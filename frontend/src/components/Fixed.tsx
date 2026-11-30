// Phase 18: steady numbers in the status boxes. Each number in a value string gets a
// right-aligned slot whose width (in monospace characters) only grows: one spare character
// for a sign or an extra digit from the start, then the widest it has been. So a sign
// appearing, or 99 % becoming 100 %, does not shift the other numbers or the box.
const widths = new Map<string, number>();
const NUM = /^[+\-−]?\d/;

export default function Fixed({ id, text }: { id: string; text: string }) {
  const parts = text.split(/(\s+)/);
  let n = 0;
  return (
    <>
      {parts.map((t, i) => {
        if (!NUM.test(t)) return t;
        const key = `${id}#${n++}`;
        const want = t.length + (/^[+\-−]/.test(t) ? 0 : 1);
        const w = Math.max(widths.get(key) ?? 0, want);
        widths.set(key, w);
        return <span key={i} className="fx" style={{ minWidth: `${w}ch` }}>{t}</span>;
      })}
    </>
  );
}
