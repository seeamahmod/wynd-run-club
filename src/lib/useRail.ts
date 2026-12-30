import { useEffect, useState, type RefObject } from "react";
import { prefersReducedMotion } from "./motion";

/** Scroll position at which each item stands on the starting line. */
function offsets(el: HTMLElement) {
  const edge = parseFloat(getComputedStyle(el).paddingLeft);
  return Array.from(el.children, (child) => (child as HTMLElement).offsetLeft - edge);
}

/** Follows a sideways list, by arrow, swipe, keyboard or filter. `count` leaves out any closing panel. */
export function useRail(rail: RefObject<HTMLElement | null>, count: number) {
  const [state, setState] = useState({ index: 0, visible: 1, start: true, end: false });

  useEffect(() => {
    const el = rail.current!;
    const read = () => {
      const x = el.scrollLeft;
      const all = offsets(el);
      let index = 0;
      all.slice(0, count).forEach((left, i) => {
        if (Math.abs(left - x) < Math.abs(all[index] - x)) index = i;
      });
      const style = getComputedStyle(el);
      const inner = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const gap = parseFloat(style.columnGap) || 0;
      const width = (el.children[0] as HTMLElement).offsetWidth;
      const visible = Math.max(1, Math.floor((inner + gap + 2) / (width + gap)));
      const next = { index, visible, start: index === 0, end: index >= count - 1 || x > el.scrollWidth - el.clientWidth - 8 };
      setState((now) => (JSON.stringify(now) === JSON.stringify(next) ? now : next));
    };
    read();
    const resize = new ResizeObserver(read);
    resize.observe(el);
    el.addEventListener("scroll", read, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", read);
    };
  }, [rail, count]);

  const goTo = (target: number, jump = false) => {
    const el = rail.current!;
    const left = offsets(el)[Math.min(count - 1, Math.max(0, target))];
    el.scrollTo({ left, behavior: jump || prefersReducedMotion() ? "instant" : "smooth" });
  };
  return { ...state, goTo };
}
