// Small colour maps for overlays and legends. t in [0, 1].
const TURBO: [number, number, number][] = [
  [48, 18, 59], [65, 69, 171], [70, 117, 237], [57, 162, 252], [27, 207, 212], [36, 236, 166],
  [97, 252, 108], [164, 252, 59], [209, 232, 52], [243, 198, 58], [254, 155, 45], [243, 99, 21],
  [217, 56, 6], [177, 25, 1], [122, 4, 3],
];
const VIRIDIS: [number, number, number][] = [
  [68, 1, 84], [72, 40, 120], [62, 74, 137], [49, 104, 142], [38, 130, 142], [31, 158, 137],
  [53, 183, 121], [109, 205, 89], [180, 222, 44], [253, 231, 37],
];

function sample(tab: [number, number, number][], t: number): [number, number, number] {
  if (!isFinite(t)) return [90, 90, 90];
  t = Math.min(1, Math.max(0, t)) * (tab.length - 1);
  const i = Math.min(tab.length - 2, Math.floor(t)), f = t - i;
  const a = tab[i], b = tab[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

export type MapName = "turbo" | "viridis";
export function cmap(name: MapName, t: number): [number, number, number] {
  return sample(name === "turbo" ? TURBO : VIRIDIS, t);
}
export function cmapCss(name: MapName, t: number): string {
  const [r, g, b] = cmap(name, t);
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}
export function cmapGradient(name: MapName): string {
  const stops = Array.from({ length: 11 }, (_, i) => `${cmapCss(name, i / 10)} ${i * 10}%`);
  return `linear-gradient(90deg, ${stops.join(",")})`;
}
