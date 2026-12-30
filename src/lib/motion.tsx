import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: "expo.out", duration: 1.2 });

export { gsap };

export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Smooth scroll: Lenis runs on the GSAP ticker, so ScrollTrigger and the scroll position never drift apart. */
const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({ duration: 1.1, smoothWheel: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* Scroll effects set in the markup. The names follow the hints on the Figma layers.
 *
 *  data-scale         a photo settles from slightly zoomed in, held at its top edge so no head is cut
 *  data-parallax      the element drifts up a little (the card on the hero photo)
 *  data-split         masked line reveal for headings
 *  data-reveal        fades and rises once
 *  data-stagger       the same for each child, one after another
 *  data-count         a number counts up once
 *  data-bar           a bar grows from the left
 *  data-wynd          a photo opens like a narrow lane between two walls
 *  data-haar          sea mist lifts and thins while the photo scrolls by
 */
const all = (root: HTMLElement, name: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-${name}]`));

function setup(root: HTMLElement) {
  all(root, "scale").forEach((frame) => {
    const img = frame.querySelector("img");
    if (img) gsap.fromTo(img, { scale: 1.08, transformOrigin: "50% 0%" }, { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom 80%", scrub: true } });
  });

  all(root, "parallax").forEach((el) => {
    gsap.to(el, { y: -36, ease: "none", scrollTrigger: { trigger: el, start: "top 60%", end: "bottom top", scrub: true } });
  });

  all(root, "split").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        return gsap.from(self.lines, { yPercent: 115, duration: 1.1, stagger: 0.1, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      },
    });
  });

  all(root, "reveal").forEach((el) => {
    gsap.from(el, { y: 32, opacity: 0, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
  });

  all(root, "stagger").forEach((el) => {
    // A rail clips anything pushed below it, so its cards come in from the side.
    const sideways = /auto|scroll/.test(getComputedStyle(el).overflowX);
    gsap.from(Array.from(el.children), { [sideways ? "x" : "y"]: 48, opacity: 0, stagger: 0.09, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });

  all(root, "count").forEach((el) => {
    const text = el.textContent ?? "";
    const m = text.match(/^(\D*)([\d,]*\.?\d+)(.*)$/);
    if (!m) return;
    const [, before, number, after] = m;
    const target = parseFloat(number.replace(/,/g, ""));
    const decimals = number.split(".")[1]?.length ?? 0;
    const state = { v: 0 };
    const write = () => {
      el.textContent = before + state.v.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + after;
    };
    gsap.to(state, { v: target, duration: 1.6, ease: "power3.out", onUpdate: write, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
  });

  all(root, "bar").forEach((el) => {
    gsap.from(el, { scaleX: 0, transformOrigin: "0% 50%", duration: 1.4, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
  });

  all(root, "wynd").forEach((el) => {
    const radius = getComputedStyle(el).borderTopLeftRadius;
    const open = gsap.timeline({ defaults: { duration: 1.5, ease: "expo.inOut" }, scrollTrigger: { trigger: el, start: "top 78%", once: true } });
    open.fromTo(el, { clipPath: `inset(0% 45% 0% 45% round ${radius})` }, { clipPath: `inset(0% 0% 0% 0% round ${radius})`, clearProps: "clipPath" });
    const img = el.querySelector("img");
    if (img) open.from(img, { scale: 1.12, transformOrigin: "50% 0%" }, 0);
  });

  all(root, "haar").forEach((el) => {
    const photo = el.parentElement ?? el;
    gsap.to(el, { y: -70, opacity: 0, ease: "none", scrollTrigger: { trigger: photo, start: () => (photo.getBoundingClientRect().top + window.scrollY < window.innerHeight ? "top 55%" : "center 65%"), end: "bottom 35%", scrub: 0.6 } });
  });
}

/** Wires every data attribute effect inside `root`. Runs again when `key` changes (route). */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    let ctx: gsap.Context | null = null;
    let cancelled = false;

    // Split text needs the real font metrics.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => setup(root), root);
      ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [rootRef, key]);
}
