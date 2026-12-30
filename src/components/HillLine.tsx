import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";

/* The line of the design, drawn in a box of 1256 by 120. */
const LINE =
  "M0 112C120 108 200 96 300 86C400 76 460 52 540 36C620 20 660 8 720 10C780 12 840 44 920 62C1000 80 1100 92 1256 100";
const [WIDTH, HEIGHT] = [1256, 120];
const PEAK = 720;

/* The four groups, first the one that gets there first. Seconds to the top and where each one waits. */
const climbers = [
  { name: "ridge", colour: "bg-white", seconds: 3.4, waits: 34 },
  { name: "granite", colour: "bg-[#f1d79a]", seconds: 4.1, waits: 12 },
  { name: "thistle", colour: "bg-[#b9d0b3]", seconds: 4.9, waits: -12 },
  { name: "heather", colour: "bg-[#d3a6cb]", seconds: 6, waits: -34 },
];

/** Height of the line at each x, read once from the path itself. */
function readLine(path: SVGPathElement) {
  const heights = new Float32Array(WIDTH + 1);
  const length = path.getTotalLength();
  let x = 0;
  for (let at = 0; x <= WIDTH && at <= length + 2; at += 1) {
    const p = path.getPointAtLength(Math.min(at, length));
    while (x <= p.x + 0.5 && x <= WIDTH) heights[x++] = p.y;
  }
  while (x <= WIDTH) heights[x++] = heights[x - 2];
  return heights;
}

/** We wait at the top: the line draws, four dots climb at their own pace, stop at the peak until the last is up, and go down together. */
export function HillLine() {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = box.current!;
    const heights = readLine(line.current!);
    const dots = Array.from(el.querySelectorAll<HTMLElement>("[data-climber]"));
    const at = climbers.map(() => ({ x: 0 }));

    const place = () => {
      const { width, height } = el.getBoundingClientRect();
      dots.forEach((dot, i) => {
        const x = Math.min(WIDTH, Math.max(0, at[i].x));
        gsap.set(dot, { x: (x / WIDTH) * width, y: (heights[Math.round(x)] / HEIGHT) * height });
      });
    };

    const last = Math.max(...climbers.map((c) => c.seconds));
    const story = gsap.timeline({ paused: true, onUpdate: place });
    story.fromTo("[data-hill-draw]", { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: 1.5, ease: "power2.inOut" }, 0);
    story.fromTo("[data-hill-peak]", { scale: 0 }, { scale: 1, duration: 0.6, ease: "back.out(2)" }, 0.9);
    climbers.forEach((c, i) => {
      story.set(at[i], { x: 0 }, 0);
      story.fromTo(dots[i], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 1.2 + i * 0.12);
      story.to(at[i], { x: PEAK + c.waits, duration: c.seconds, ease: "sine.inOut" }, 1.3 + i * 0.12);
    });
    const all = 1.7 + last;
    story.to("[data-hill-peak]", { scale: 1.6, duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut" }, all);
    climbers.forEach((c, i) => {
      story.to(at[i], { x: WIDTH - 40 + c.waits, duration: 3.6, ease: "sine.inOut" }, all + 0.7);
      story.to(dots[i], { opacity: 0, duration: 0.6, ease: "none" }, all + 3.9);
    });

    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !story.isActive()) story.restart();
    }, { threshold: 0.6 });
    // The line stays drawn while the visitor is still above it, so nothing is ever missing.
    watch.observe(el);
    window.addEventListener("resize", place);
    return () => {
      watch.disconnect();
      window.removeEventListener("resize", place);
      story.revert();
    };
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="relative h-20 md:h-30">
      <svg data-hill-draw viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full overflow-visible">
        <path ref={line} d={LINE} stroke="#fff" strokeOpacity={0.85} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="absolute size-0" style={{ left: `${(PEAK / WIDTH) * 100}%`, top: `${(10 / HEIGHT) * 100}%` }}>
        <span data-hill-peak className="absolute -top-1.5 -left-1.5 size-3 rounded-full bg-ochre" />
      </span>
      {climbers.map((c) => (
        <span key={c.name} data-climber className="absolute top-0 left-0 size-0 opacity-0">
          <span className={`absolute -top-1 -left-1 size-2 rounded-full ${c.colour}`} />
        </span>
      ))}
    </div>
  );
}
