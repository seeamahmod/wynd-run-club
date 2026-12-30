import type { Point } from "../data/routes";

/** Slopes for a smooth line that never overshoots a summit or a valley (monotone cubic). */
function slopes(points: readonly Point[]) {
  const d = points.slice(1).map(([x, y], i) => (y - points[i][1]) / (x - points[i][0]));
  return points.map((_, i) => {
    if (i === 0) return d[0];
    if (i === points.length - 1) return d[i - 1];
    const [a, b] = [d[i - 1], d[i]];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
}

/** Height in metres at a given distance along the route. */
export function heightAt(points: readonly Point[], km: number) {
  const m = slopes(points);
  const i = Math.max(0, Math.min(points.length - 2, points.findIndex(([x]) => x >= km) - 1));
  const [x0, y0] = points[i];
  const [x1, y1] = points[i + 1];
  const w = x1 - x0;
  const t = Math.min(1, Math.max(0, (km - x0) / w));
  const [t2, t3] = [t * t, t * t * t];
  return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * w * m[i] + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * w * m[i + 1];
}

export type Scale = { low: number; high: number };

/** Room above and below, and never so tight that a canal looks like a mountain. */
export function scaleFor(points: readonly Point[]): Scale {
  const heights = points.map(([, y]) => y);
  const low = Math.min(...heights);
  const high = Math.max(...heights);
  const span = Math.max(high - low, 90);
  return { low: low - span * 0.18, high: low + span * 1.12 };
}

const STEPS = 96;

/** The line as an SVG path in a box of 1000 by `box`. */
export function linePath(points: readonly Point[], { low, high }: Scale, box: number) {
  const end = points[points.length - 1][0];
  return Array.from({ length: STEPS + 1 }, (_, i) => {
    const y = box - ((heightAt(points, (end * i) / STEPS) - low) / (high - low)) * box;
    return `${i ? "L" : "M"}${((1000 * i) / STEPS).toFixed(1)} ${y.toFixed(1)}`;
  }).join("");
}
