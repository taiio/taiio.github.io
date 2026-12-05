import { useEffect } from "react";
import { sfx } from "../lib/sound";

/** Tiếng "tách" cho mọi nút bấm trong app. */
export function useClickSound() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest("button:not(:disabled)")) sfx.click();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
