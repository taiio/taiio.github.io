import { onChildAdded, onValue, push, ref, remove, set, type Unsubscribe } from "firebase/database";
import { cleanChat } from "./chatText";
import { db, dbPath } from "./firebase";

// Chat P2P bằng WebRTC data channel. Firebase chỉ chuyển "tín hiệu" (offer / answer / ICE) để hai trình duyệt tìm thấy nhau;
// tin nhắn đi thẳng giữa hai máy, không qua server.
//
// Bắt tay do KHÁCH khởi động để không bao giờ dính tín hiệu cũ:
//   khách tạo sid mới -> ghi "ready" -> chủ phòng thấy sid mới thì tạo offer -> khách trả answer -> hai bên trao ICE.
// Mọi gói tín hiệu đều gắn sid, gói của phiên khác bị bỏ qua.
//
// Mặc định chỉ có STUN công cộng. Nếu hai máy ở sau NAT khó (4G, mạng công ty) thì cần TURN: đặt VITE_TURN_URL
// (nhiều URL cách nhau dấu phẩy), VITE_TURN_USERNAME, VITE_TURN_CREDENTIAL.
const env = import.meta.env;
const ICE: RTCConfiguration = {
  iceServers: [
    { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] },
    ...(env.VITE_TURN_URL
      ? [{ urls: String(env.VITE_TURN_URL).split(","), username: env.VITE_TURN_USERNAME, credential: env.VITE_TURN_CREDENTIAL }]
      : []),
  ],
};

export type ChatLink = { send: (text: string) => boolean; close: () => void };
type Handlers = { onMessage: (text: string) => void; onState: (connected: boolean) => void; onError: (e: unknown) => void };

const at = (code: string, path: string) => ref(db!, dbPath(`signals/${code}/${path}`));

/** Xóa tín hiệu của phòng (chủ phòng gọi khi rời phòng). */
export const clearSignals = (code: string) => remove(ref(db!, dbPath(`signals/${code}`))).catch(() => {});

/** Một phiên WebRTC: peer connection + data channel + hàng đợi ICE. */
function makePeer(code: string, sid: string, outbox: "host_ice" | "guest_ice", h: Handlers) {
  const pc = new RTCPeerConnection(ICE);
  const pending: RTCIceCandidateInit[] = []; // ICE đến trước khi có remote description
  let channel: RTCDataChannel | null = null;

  const bind = (c: RTCDataChannel) => {
    channel = c;
    c.onopen = () => h.onState(true);
    c.onclose = () => h.onState(false);
    c.onmessage = (e) => {
      const text = cleanChat(String(e.data)); // tin nhắn từ đối phương cũng phải qua làm sạch
      if (text) h.onMessage(text);
    };
    if (c.readyState === "open") h.onState(true); // phía nhận: channel có thể đã mở khi sự kiện datachannel được bắn
  };
  pc.onicecandidate = (e) => {
    if (e.candidate) push(at(code, outbox), { sid, ...JSON.parse(JSON.stringify(e.candidate)) }).catch(h.onError);
  };
  pc.onconnectionstatechange = () => {
    if (["failed", "disconnected", "closed"].includes(pc.connectionState)) h.onState(false);
  };
  pc.ondatachannel = (e) => bind(e.channel);

  return {
    sid,
    pc,
    bind,
    addIce(c: RTCIceCandidateInit) {
      if (pc.remoteDescription) pc.addIceCandidate(c).catch(() => {});
      else pending.push(c);
    },
    flush() { for (const c of pending.splice(0)) pc.addIceCandidate(c).catch(() => {}); },
    send(text: string) {
      if (channel?.readyState !== "open") return false;
      channel.send(text);
      return true;
    },
    close() {
      channel?.close();
      pc.close();
    },
  };
}
type Peer = ReturnType<typeof makePeer>;

/** role 0 = chủ phòng (tạo offer), role 1 = khách (khởi động bắt tay và trả answer). */
export function openChat(code: string, role: 0 | 1, h: Handlers): ChatLink {
  const unsubs: Unsubscribe[] = [];
  let peer: Peer | null = null;
  let closed = false;

  // ICE của đối phương: chỉ nhận gói cùng phiên (sid)
  unsubs.push(onChildAdded(at(code, role === 0 ? "guest_ice" : "host_ice"), (s) => {
    const { sid, ...cand } = s.val() ?? {};
    if (peer && sid === peer.sid) peer.addIce(cand);
  }, h.onError));

  if (role === 0) {
    let offAnswer: Unsubscribe | null = null;
    unsubs.push(onValue(at(code, "ready"), (s) => {
      const sid = s.val()?.sid as string | undefined;
      if (!sid || closed || sid === peer?.sid) return;
      peer?.close();
      offAnswer?.();
      const p = (peer = makePeer(code, sid, "host_ice", h));
      p.bind(p.pc.createDataChannel("chat"));
      offAnswer = onValue(at(code, "answer"), (a) => {
        const ans = a.val();
        if (ans?.sid === p.sid && !p.pc.remoteDescription)
          p.pc.setRemoteDescription({ type: ans.type, sdp: ans.sdp }).then(() => p.flush()).catch(h.onError);
      }, h.onError);
      (async () => {
        const offer = await p.pc.createOffer();
        await p.pc.setLocalDescription(offer);
        await set(at(code, "offer"), { sid, type: offer.type, sdp: offer.sdp });
      })().catch(h.onError);
    }, h.onError));
    unsubs.push(() => offAnswer?.());
  } else {
    const sid = crypto.randomUUID();
    const p = (peer = makePeer(code, sid, "guest_ice", h));
    unsubs.push(onValue(at(code, "offer"), (s) => {
      const o = s.val();
      if (!o || o.sid !== sid || p.pc.remoteDescription || closed) return;
      (async () => {
        await p.pc.setRemoteDescription({ type: o.type, sdp: o.sdp });
        p.flush();
        const answer = await p.pc.createAnswer();
        await p.pc.setLocalDescription(answer);
        await set(at(code, "answer"), { sid, type: answer.type, sdp: answer.sdp });
      })().catch(h.onError);
    }, h.onError));
    set(at(code, "ready"), { sid }).catch(h.onError); // báo "tôi sẵn sàng": chủ phòng sẽ tạo offer cho sid này
  }

  return {
    send: (text) => peer?.send(text) ?? false,
    close() {
      closed = true;
      unsubs.forEach((u) => u());
      peer?.close();
    },
  };
}
