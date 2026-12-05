/** Mã phòng hiện thành từng ô lớn. */
export function CodeBoxes({ code, label, small = false }: { code: string; label: string; small?: boolean }) {
  return (
    <div className={`code ${small ? "small" : ""}`} aria-label={`${label} ${code}`}>
      {[...code].map((c, i) => <span key={i} style={small ? undefined : { animationDelay: `${i * 60}ms` }}>{c}</span>)}
    </div>
  );
}
