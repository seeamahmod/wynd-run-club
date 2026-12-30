import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { mainNav, moreNav } from "../data/nav";
import { useLenis } from "../lib/motion";
import { CloseIcon, MenuIcon } from "./icons";
import { Logo } from "./Logo";
import { ButtonLink } from "./ui";

/** Leaves while reading down the page and comes back as soon as the visitor scrolls up. */
function useHeaderState() {
  const [state, setState] = useState({ hidden: false, raised: false });
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setState({ hidden: y > last && y > 160, raised: y > 24 });
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

export function Header() {
  const { hidden, raised } = useHeaderState();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = useCallback(() => setOpen(false), []);
  useEffect(close, [pathname, close]);

  return (
    <>
      <header
        data-hidden={hidden || undefined}
        className={`fixed inset-x-0 top-0 z-40 bg-paper transition-[transform,box-shadow] duration-500 ease-out-soft ${hidden ? "-translate-y-full focus-within:translate-y-0" : ""} ${raised ? "shadow-[0_1px_0_var(--color-line)]" : ""}`}
      >
        <div className={`wrap grid grid-cols-[1fr_auto] items-center transition-[padding] duration-500 ease-out-soft lg:grid-cols-[1fr_auto_1fr] ${raised ? "py-3" : "py-4 lg:py-6"}`}>
          <Logo className="justify-self-start" />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-0.5 rounded-full bg-white p-1.5">
              {mainNav.map((l, i) => (
                <li key={l.to}>
                  {/* On the home page the first pill is lit, as in the design. */}
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      `flex h-10 items-center rounded-full px-[18px] text-[15px] leading-[1.3] font-medium transition-colors duration-300 ${isActive || (pathname === "/" && i === 0) ? "bg-heather-soft" : "hover:bg-paper"}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink to="/first-run" className="justify-self-end max-lg:hidden">
            Join a free run
          </ButtonLink>
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="grid size-12 place-items-center rounded-full bg-ink text-white lg:hidden">
            <MenuIcon />
          </button>
        </div>
      </header>
      {open && <MobileMenu onClose={close} />}
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    lenis?.stop();
    const items = () => Array.from(panel.current!.querySelectorAll<HTMLElement>("a,button"));
    items()[1]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const all = items();
      const [edge, other] = e.shiftKey ? [all[0], all[all.length - 1]] : [all[all.length - 1], all[0]];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      other.focus();
    };
    // The panel only exists below the desktop layout.
    const wide = window.matchMedia("(width >= 1024px)");
    wide.addEventListener("change", onClose);
    document.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", onClose);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      lenis?.start();
      opener?.focus();
    };
  }, [lenis, onClose]);

  return (
    <div ref={panel} data-lenis-prevent role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex animate-[menu-in_.45s_var(--ease-out-soft)] flex-col overflow-y-auto bg-paper lg:hidden">
      <div className="wrap flex items-center justify-between py-4">
        <Logo onClick={onClose} />
        <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-12 place-items-center rounded-full bg-ink text-white">
          <CloseIcon />
        </button>
      </div>
      <nav aria-label="Mobile" className="wrap flex grow flex-col justify-between gap-8 pt-4 pb-8">
        <ul>
          {mainNav.map((l) => (
            <li key={l.to} className="border-b border-line">
              <NavLink to={l.to} onClick={onClose} className="block py-3.5 font-display text-[32px] leading-[1.2] font-medium tracking-[-0.03em] aria-[current=page]:text-heather">
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-2 gap-x-4">
          {moreNav.map((l) => (
            <li key={l.to}>
              <Link to={l.to} onClick={onClose} className="flex min-h-11 items-center font-medium">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink to="/first-run" onClick={onClose} className="w-full !justify-between">
          Join a free run
        </ButtonLink>
      </nav>
    </div>
  );
}
