export const MAX_CHAT = 200;

/** Làm sạch một tin nhắn chat (gửi đi hoặc nhận về): bỏ ký tự điều khiển, gộp khoảng trắng, cắt cho vừa độ dài. */
export const cleanChat = (raw: string) =>
  raw.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, MAX_CHAT);
