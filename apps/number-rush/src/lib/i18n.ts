export const LOCALES = ['vi', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const isLocale = (s: string): s is Locale => (LOCALES as readonly string[]).includes(s);

const en = {
  'app.title': 'Number Rush', 'nav.home': 'Home', 'nav.fonts': 'Handwriting', 'nav.marks': 'Pen marks',
  'home.tag': 'Circle the numbers on paper before anyone else does.',
  'home.how': 'Find 1, 2, 3… in order. The first player to circle each number scores a point.',
  'nick': 'Nickname', 'nick.ph': 'Your name',
  'tab.create': 'Create room', 'tab.join': 'Join room', 'tabs.label': 'Room options',
  'create.title': 'Create a room', 'create.max': 'Highest number', 'create.players': 'Players', 'create.font': 'Handwriting',
  'create.presets': 'Quick picks', 'create.sample': 'Preview', 'players.aria': '{n} players',
  'create.hint': '{n} numbers on a {r}×{c} board, {p} players.', 'create.err': '✗ Highest number: 2–400. Players: 2–8.',
  'create.btn': 'Create room', 'create.busy': 'Creating…', 'create.fail': '✗ Could not create the room. Try again.',
  'join.title': 'Join a room', 'join.code': 'Room code',
  'join.hint': 'Type the 5-character code. You join automatically.', 'join.checking': 'Checking…',
  'join.found': '✓ Room found, joining…', 'join.notfound': '✗ No room with this code.', 'join.err': '✗ Could not check the code. Try again.',
  'cfg.missing': 'Firebase is not configured. Set the VITE_FIREBASE_* variables (see .env.example).', 'auth.fail': 'Could not sign in anonymously. Enable Anonymous sign-in in Firebase Authentication.',
  'pick.late': '✗ Someone was faster.',
  'room.missing': 'This room does not exist or has expired.', 'room.back': 'Back to home', 'room.loading': 'Loading room…',
  'room.joinas': 'Join as player', 'room.watch': 'Watch only', 'room.late': 'The game already started: you can watch.',
  'room.joining': 'Joining the room…', 'room.autowatch': 'The game already started, so you are watching.',
  'room.share': 'Share this code with your friends', 'copy.code': 'Copy code', 'copy.link': 'Copy link', 'copied': 'Copied ✓',
  'room.code': 'Room', 'room.leave': 'Leave room',
  'status.waiting': 'Waiting', 'status.countdown': 'Starting', 'status.playing': 'Playing', 'status.finished': 'Finished',
  'conn.on': '✓ Connected', 'conn.off': '⚠ Reconnecting…',
  'seats': 'Players {n}/{max}', 'seat.empty': 'Empty seat', 'seat.host': 'host', 'seat.online': 'online', 'seat.offline': 'offline',
  'you': '(you)', 'spectators': '{n} watching',
  'wait.left': 'Waiting for {n} more player(s)', 'wait.full': 'Everyone is here! Starting…', 'wait.hint': 'The game starts by itself when every seat is taken.',
  'cd.title': 'Get ready!', 'cd.sub': 'Round {n} starts in', 'round': 'Round {n}', 'wins.aria': '{n} rounds won',
  'find': 'Find', 'progress': '{n} / {max}',
  'pick.wrong': '✗ That’s {n}. Find {t}.', 'pick.spectator': '✗ Spectators can watch but not select.', 'pick.err': '✗ Could not send. Try again.',
  'zoom.in': 'Zoom in', 'zoom.out': 'Zoom out', 'zoom.fit': 'Fit', 'zoom.hint': 'Pinch or Ctrl + scroll to zoom, drag to move. Hold + / − to zoom 1% at a time',
  'chat.title': 'Chat', 'chat.open': 'Open chat', 'chat.openn': 'Open chat, {n} new', 'chat.close': 'Close chat',
  'chat.send': 'Send', 'chat.ph': 'Say something', 'chat.emoji': 'Add emoji {e}', 'chat.spec': 'spectator',
  'result.wins': '{name} wins', 'result.draw': 'Draw', 'result.rematch': 'Next round', 'result.view': 'View board', 'result.series': 'Rounds won: {s}',
  'pen.blue': 'Blue', 'pen.red': 'Red', 'pen.green': 'Green', 'pen.purple': 'Purple', 'pen.orange': 'Orange', 'pen.teal': 'Teal', 'pen.pink': 'Pink', 'pen.brown': 'Brown',
  'fonts.title': 'Handwriting', 'fonts.desc': 'Fonts you can pick for a room. Easy ones help beginners, hard ones make the hunt harder.',
  'fonts.level': 'level {n}', 'fonts.digits': 'Digits 0–9', 'fonts.pair': '6 and 9 side by side',
  'fonts.cue': 'Numbers containing 6 or 9 get a small underline, and numbers never tilt more than 65°, so 6 can’t turn into 9.',
  'marks.title': 'Pen marks', 'marks.desc': 'Every number found is circled with one of six hand-drawn marks. One is picked at random and everyone sees the same drawing.',
  'marks.replay': 'Tap a mark to draw it again.',
  'mark.0': 'Quick oval', 'mark.1': 'Double loop', 'mark.2': 'Scribbled circle', 'mark.3': 'Tilted oval', 'mark.4': 'Open loop', 'mark.5': 'Emphasis mark',
  'sound.mute': 'Mute sound', 'sound.unmute': 'Turn sound on',
} as const;
export type Key = keyof typeof en;
// Typed as Record<Key, string>: a missing or extra Vietnamese key is a compile error.
const vi: Record<Key, string> = {
  'app.title': 'Number Rush', 'nav.home': 'Trang chủ', 'nav.fonts': 'Kiểu chữ', 'nav.marks': 'Nét khoanh',
  'home.tag': 'Khoanh tròn các con số trên giấy trước mọi người.',
  'home.how': 'Tìm 1, 2, 3… theo thứ tự. Ai khoanh được số đó trước sẽ ghi một điểm.',
  'nick': 'Biệt danh', 'nick.ph': 'Tên của bạn',
  'tab.create': 'Tạo phòng', 'tab.join': 'Vào phòng', 'tabs.label': 'Tùy chọn phòng',
  'create.title': 'Tạo phòng', 'create.max': 'Số lớn nhất', 'create.players': 'Số người chơi', 'create.font': 'Kiểu chữ',
  'create.presets': 'Chọn nhanh', 'create.sample': 'Xem trước', 'players.aria': '{n} người chơi',
  'create.hint': '{n} số trên bàn {r}×{c}, {p} người chơi.', 'create.err': '✗ Số lớn nhất: 2–400. Người chơi: 2–8.',
  'create.btn': 'Tạo phòng', 'create.busy': 'Đang tạo…', 'create.fail': '✗ Không tạo được phòng. Thử lại nhé.',
  'join.title': 'Vào phòng', 'join.code': 'Mã phòng',
  'join.hint': 'Nhập mã 5 ký tự, bạn sẽ tự động vào phòng.', 'join.checking': 'Đang kiểm tra…',
  'join.found': '✓ Đã thấy phòng, đang vào…', 'join.notfound': '✗ Không có phòng nào với mã này.', 'join.err': '✗ Không kiểm tra được mã. Thử lại nhé.',
  'cfg.missing': 'Chưa cấu hình Firebase. Hãy đặt các biến VITE_FIREBASE_* (xem .env.example).', 'auth.fail': 'Không đăng nhập ẩn danh được. Hãy bật Anonymous trong Firebase Authentication.',
  'pick.late': '✗ Có người nhanh hơn.',
  'room.missing': 'Phòng này không tồn tại hoặc đã hết hạn.', 'room.back': 'Về trang chủ', 'room.loading': 'Đang tải phòng…',
  'room.joinas': 'Vào chơi', 'room.watch': 'Chỉ xem', 'room.late': 'Ván đã bắt đầu: bạn có thể vào xem.',
  'room.joining': 'Đang vào phòng…', 'room.autowatch': 'Ván đã bắt đầu nên bạn vào xem.',
  'room.share': 'Gửi mã này cho bạn bè', 'copy.code': 'Sao chép mã', 'copy.link': 'Sao chép liên kết', 'copied': 'Đã sao chép ✓',
  'room.code': 'Phòng', 'room.leave': 'Rời phòng',
  'status.waiting': 'Đang chờ', 'status.countdown': 'Sắp bắt đầu', 'status.playing': 'Đang chơi', 'status.finished': 'Kết thúc',
  'conn.on': '✓ Đã kết nối', 'conn.off': '⚠ Đang kết nối lại…',
  'seats': 'Người chơi {n}/{max}', 'seat.empty': 'Ghế trống', 'seat.host': 'chủ phòng', 'seat.online': 'trực tuyến', 'seat.offline': 'mất kết nối',
  'you': '(bạn)', 'spectators': '{n} người xem',
  'wait.left': 'Đang đợi thêm {n} người chơi', 'wait.full': 'Đủ người rồi! Đang bắt đầu…', 'wait.hint': 'Ván sẽ tự bắt đầu khi đủ người, chủ phòng không cần bấm gì.',
  'cd.title': 'Sẵn sàng nào!', 'cd.sub': 'Ván {n} bắt đầu sau', 'round': 'Ván {n}', 'wins.aria': 'Thắng {n} ván',
  'find': 'Tìm', 'progress': '{n} / {max}',
  'pick.wrong': '✗ Đó là số {n}. Hãy tìm {t}.', 'pick.spectator': '✗ Người xem chỉ được xem, không chọn số.', 'pick.err': '✗ Gửi không được. Thử lại nhé.',
  'zoom.in': 'Phóng to', 'zoom.out': 'Thu nhỏ', 'zoom.fit': 'Vừa khung', 'zoom.hint': 'Chụm hai ngón hoặc Ctrl + cuộn để zoom, kéo để di chuyển. Giữ + / − để zoom từng 1%',
  'chat.title': 'Trò chuyện', 'chat.open': 'Mở trò chuyện', 'chat.openn': 'Mở trò chuyện, {n} tin mới', 'chat.close': 'Đóng trò chuyện',
  'chat.send': 'Gửi', 'chat.ph': 'Nhắn gì đó…', 'chat.emoji': 'Thêm emoji {e}', 'chat.spec': 'người xem',
  'result.wins': '{name} thắng', 'result.draw': 'Hòa', 'result.rematch': 'Ván tiếp theo', 'result.view': 'Xem bàn', 'result.series': 'Số ván thắng: {s}',
  'pen.blue': 'Xanh dương', 'pen.red': 'Đỏ', 'pen.green': 'Xanh lá', 'pen.purple': 'Tím', 'pen.orange': 'Cam', 'pen.teal': 'Xanh ngọc', 'pen.pink': 'Hồng', 'pen.brown': 'Nâu',
  'fonts.title': 'Kiểu chữ', 'fonts.desc': 'Các kiểu chữ có thể chọn cho phòng. Kiểu dễ đọc hợp người mới, kiểu khó làm cuộc tìm kiếm gay go hơn.',
  'fonts.level': 'cấp {n}', 'fonts.digits': 'Chữ số 0–9', 'fonts.pair': '6 và 9 cạnh nhau',
  'fonts.cue': 'Số có chứa 6 hoặc 9 được gạch chân nhỏ, và số không nghiêng quá 65°, nên 6 không thể biến thành 9.',
  'marks.title': 'Nét khoanh', 'marks.desc': 'Mỗi số tìm được sẽ được khoanh bằng một trong sáu nét vẽ tay. Một nét được chọn ngẫu nhiên và mọi người thấy cùng một hình.',
  'marks.replay': 'Chạm vào một nét để vẽ lại.',
  'mark.0': 'Oval nhanh', 'mark.1': 'Vòng đôi', 'mark.2': 'Vòng nguệch ngoạc', 'mark.3': 'Oval nghiêng', 'mark.4': 'Vòng hở', 'mark.5': 'Khoanh nhấn',
  'sound.mute': 'Tắt âm thanh', 'sound.unmute': 'Bật âm thanh',
};
export const DICT: Record<Locale, Record<Key, string>> = { en, vi };

export type Vars = Record<string, string | number>;
export function t(locale: string, key: Key, vars?: Vars): string {
  let s: string = (DICT as Record<string, Record<Key, string>>)[locale]?.[key] ?? DICT.en[key] ?? key;
  for (const k in vars) s = s.replaceAll(`{${k}}`, String(vars[k]));
  return s;
}
export const getT = (locale: string) => (key: Key, vars?: Vars) => t(locale, key, vars);
