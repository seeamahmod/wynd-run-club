import { Link } from "react-router-dom";
import { email, footerNav, phone, socials } from "../data/nav";
import { prefersReducedMotion, useLenis } from "../lib/motion";
import { ArrowUpIcon } from "./icons";
import { Eyebrow } from "./ui";

export function Footer() {
  const lenis = useLenis();
  const toTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "instant" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <footer data-section="12" className="on-dark overflow-hidden bg-forest pt-18 pb-6 text-white md:pt-24 lg:pt-30">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-14 lg:flex-row">
          <div className="flex flex-col items-start gap-4">
            <Eyebrow dot="bg-ochre">Say hello</Eyebrow>
            {/* The address and number belong to a made up club, so both lead to the contact page. */}
            <Link to="/contact" className="font-display text-[clamp(1.875rem,1.3rem+2.6vw,3.5rem)] leading-[1.14] font-medium tracking-[-0.04em] transition-colors duration-300 hover:text-heather-soft">
              {email}
            </Link>
            <Link to="/contact" className="t-h3 text-white/70 transition-colors duration-300 hover:text-white">
              {phone}
            </Link>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:flex lg:gap-16">
            {footerNav.map((col) => (
              <div key={col.title} className="flex flex-col gap-3.5">
                <p className="t-small font-medium text-white/60">{col.title}</p>
                <ul className="flex flex-col gap-3.5">
                  {col.links.map((l) => (
                    <li key={l.label} className="leading-6">
                      <Link to={l.to} className="inline-block transition-colors duration-300 hover:text-heather-soft max-lg:-my-1.5 max-lg:py-1.5">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 lg:mt-20">
          <ul className="flex flex-wrap gap-2">
            {socials.map((name) => (
              <li key={name}>
                <Link to="/contact#follow" className="t-small flex h-10 items-center rounded-full border border-white/24 px-[17px] font-medium transition-colors duration-300 hover:border-white max-md:h-11">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
          <button type="button" onClick={toTop} className="t-small flex items-center gap-3 font-medium">
            Back to top
            <span className="grid size-11 place-items-center rounded-full bg-white text-ink">
              <ArrowUpIcon size={15} strokeWidth={1.8} />
            </span>
          </button>
        </div>

        <p aria-hidden="true" className="mt-14 text-center font-display text-[min(27vw,360px)] leading-[1.12] font-medium tracking-[-0.04em] text-heather-soft select-none lg:mt-20">
          Wynd
        </p>

        <div className="t-small mt-10 flex flex-col justify-between gap-x-6 gap-y-3 border-t border-white/16 pt-[23px] text-white/60 md:flex-row lg:mt-20">
          <p>© 2026 Wynd Run Club, Edinburgh</p>
          <p>Slow miles, good company</p>
          <p>
            <Link to="/privacy" className="hover:text-white">Privacy</Link> · <Link to="/terms" className="hover:text-white">Terms</Link>
          </p>
        </div>
        <p className="t-micro mt-3 text-white/60">
          Concept website. Designed and developed by <span className="text-white/80">ZynexLab</span>. The club, its people, races, prices and numbers are made up.
        </p>
      </div>
    </footer>
  );
}
