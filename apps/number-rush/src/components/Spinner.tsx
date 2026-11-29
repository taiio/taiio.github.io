// Waiting indicators. Purely visual: the text next to them (or role="status") carries the meaning.
export function Spinner() { return <span className="spin" aria-hidden="true" />; }
export function Dots() { return <span className="dots" aria-hidden="true"><i /><i /><i /></span>; }
