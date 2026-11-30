// phase 25: SpaceCoffee-1 pictogram (same drawing as the Orbit view marker)
import { SAT_ICON_PATHS } from "../lib/satIcon";

export default function SatIcon({ size = 16, color = "var(--amber)", title }: { size?: number; color?: string; title?: string }) {
  return (
    <svg className="sat-icon" width={size} height={size} viewBox="0 0 32 32" aria-hidden={!title}>
      {title && <title>{title}</title>}
      {SAT_ICON_PATHS.map((p, i) => (
        <path key={i} d={p.d} fill={p.fill ? color : "none"} stroke={p.fill ? "none" : color} strokeWidth={p.w ?? 1.6} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}
