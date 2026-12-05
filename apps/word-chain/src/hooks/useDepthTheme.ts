import { useEffect } from "react";

const BASE_HUE = 45; // màu giấy ban đầu (kem)
const HUE_STEP = 50; // mỗi tầng xoay màu giấy và màu bút dạ thêm chừng này

/** Tầng càng cao, màu giấy / bút dạ đổi dần (CSS đọc biến --h và chuyển màu mượt). */
export function useDepthTheme(level: number) {
  useEffect(() => {
    document.documentElement.style.setProperty("--h", String(BASE_HUE + level * HUE_STEP));
    return () => {
      document.documentElement.style.removeProperty("--h");
    };
  }, [level]);
}
