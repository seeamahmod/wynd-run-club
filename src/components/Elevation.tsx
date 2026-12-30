import { useId, useState, type PointerEvent } from "react";
import type { Route } from "../data/routes";
import { heightAt, linePath, scaleFor, type Scale } from "../lib/profile";

const BOX = 300;

const Shape = ({ route, scale }: { route: Route; scale: Scale }) => {
  const line = linePath(route.profile, scale, BOX);
  return (
    <svg viewBox={`0 0 1000 ${BOX}`} preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
      <path d={`${line}L1000 ${BOX}L0 ${BOX}Z`} className="fill-heather-soft" />
      <path d={line} fill="none" className="stroke-heather" strokeWidth={2} vectorEffect="non-scaling-stroke" />
    </svg>
  );
};

/** Small profile for lists. All of them share one scale, so a canal looks like a canal next to the Pentlands. */
export const MiniElevation = ({ route, className = "h-16" }: { route: Route; className?: string }) => (
  <div className={`relative overflow-hidden ${className}`}>
    <Shape route={route} scale={{ low: -60, high: 600 }} />
  </div>
);

/** The route from the side. Hover, drag, tap or use the arrow keys: the dot shows distance and height. */
export function Elevation({ route }: { route: Route }) {
  const id = useId();
  const scale = scaleFor(route.profile);
  const top = route.profile.reduce((a, b) => (b[1] > a[1] ? b : a));
  const [km, setKm] = useState<number>(top[0]);
  const metres = Math.round(heightAt(route.profile, km));
  const across = (km / route.km) * 100;
  const down = 100 - ((heightAt(route.profile, km) - scale.low) / (scale.high - scale.low)) * 100;
  const near = [...route.marks].reverse().find((m) => m.km <= km + 0.05) ?? route.marks[0];

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const share = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
    setKm(Math.round(share * route.km * 20) / 20);
  };

  return (
    <div className="rounded-photo bg-white p-5 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <p className="flex items-baseline gap-5 tabular-nums">
          <span className="t-stat min-w-[4.2ch]">{km.toFixed(1)}</span>
          <span className="-ml-3 text-mute">km</span>
          <span className="t-stat min-w-[2.4ch]">{metres}</span>
          <span className="-ml-3 text-mute">m</span>
        </p>
        <p className="t-15 text-mute">
          <span className="font-medium text-ink">{near.name}.</span> {near.note}
        </p>
      </div>
      <div onPointerMove={follow} onPointerDown={follow} className="relative mt-6 h-44 cursor-ew-resize touch-pan-y has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-heather md:h-72">
        <Shape route={route} scale={scale} />
        <span aria-hidden="true" className="absolute inset-y-0 w-px bg-ink/25" style={{ left: `${across}%` }} />
        <span aria-hidden="true" className="absolute -mt-2 -ml-2 size-4 rounded-full border-[3px] border-white bg-ochre shadow-[0_1px_6px_rgb(31_27_34/0.35)]" style={{ left: `${across}%`, top: `${down}%` }} />
        <label htmlFor={id} className="sr-only">
          Move along the route
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={route.km}
          step={0.05}
          value={km}
          onChange={(e) => setKm(Number(e.target.value))}
          aria-valuetext={`${km.toFixed(1)} kilometres, about ${metres} metres high, ${near.name}`}
          className="pointer-events-none absolute inset-0 size-full opacity-0"
        />
      </div>
      <ol className="mt-6 grid gap-x-6 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
        {route.marks.map((m) => (
          <li key={m.km}>
            <button type="button" onClick={() => setKm(m.km)} className={`t-small flex min-h-11 w-full items-center gap-2 text-left transition-colors duration-300 hover:text-heather ${near === m ? "font-medium text-ink" : "text-mute"}`}>
              <span className="w-13 shrink-0 tabular-nums">{m.km} km</span>
              {m.name}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
