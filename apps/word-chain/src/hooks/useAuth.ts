import { useEffect, useState } from "react";
import { authReady, firebaseEnabled } from "../online/firebase";

/** Trạng thái đăng nhập ẩn danh Firebase: đang chờ / xong / hỏng (hoặc chưa cấu hình). */
export function useAuth() {
  const [state, setState] = useState<"wait" | "ok" | "fail">(firebaseEnabled ? "wait" : "fail");
  useEffect(() => { authReady.then((uid) => setState(uid ? "ok" : "fail")); }, []);
  return state;
}
