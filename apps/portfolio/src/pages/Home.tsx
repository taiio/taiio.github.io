import { useSyncExternalStore } from "react";
import { MatrixRain } from "@/components/MatrixRain";
import { Terminal } from "@/components/Terminal";
import { resume } from "@/data/resume";
import "@/styles/terminal.css";

const CALM = "(prefers-reduced-motion: reduce)";
const subscribe = (notify: () => void) => {
  const m = matchMedia(CALM);
  m.addEventListener("change", notify);
  return () => m.removeEventListener("change", notify);
};

export default function Home() {
  const calm = useSyncExternalStore(subscribe, () => matchMedia(CALM).matches, () => false);
  return (
    <>
      <title>{`${resume.name} · ${resume.title}`}</title>
      <meta name="description" content={resume.summary} />
      {!calm && <MatrixRain />}
      <Terminal key={String(calm)} calm={calm} />
    </>
  );
}
