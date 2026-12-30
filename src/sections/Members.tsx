import { useRef } from "react";
import { StarIcon } from "../components/icons";
import { Monogram, Pager, SectionHead } from "../components/ui";
import { quotes } from "../data/members";
import { useRail } from "../lib/useRail";

export function Members() {
  const rail = useRef<HTMLUListElement>(null);
  const { index, visible, start, end, goTo } = useRail(rail, quotes.length);
  // The arrows turn a whole view at a time: three steps for nine quotes on wide screens.
  const views = Math.ceil(quotes.length / visible);
  const view = end ? views - 1 : Math.min(views - 1, Math.round(index / visible));

  return (
    <section data-section="07" className="section-y">
      <div className="wrap flex flex-col gap-10 lg:gap-16">
        <SectionHead label="Members" count="05" title={"Slow miles, good company,\nreal progress."}>
          <div className="flex shrink-0 items-center gap-5">
            <p data-count className="t-stat">4.9</p>
            <div className="flex flex-col gap-1.5">
              <p role="img" aria-label="Five stars" className="flex gap-1 text-ochre">
                {[1, 2, 3, 4, 5].map((n) => (
                  <StarIcon key={n} size={16} />
                ))}
              </p>
              <p className="t-small text-mute">From 312 member reviews</p>
            </div>
          </div>
        </SectionHead>
        <ul ref={rail} data-stagger tabIndex={0} aria-label="What members say, swipe sideways" className="rail gap-4 max-lg:-mx-5 md:gap-6 md:max-lg:-mx-8 lg:[--edge:0px]">
          {quotes.map((q) => (
            <li key={q.name} className="flex w-[82vw] max-w-[424px] shrink-0 snap-start sm:w-[calc((100%-2*var(--edge)-24px)/2)] sm:max-w-none lg:w-[calc((100%-48px)/3)]">
              <figure className="flex w-full flex-col justify-between gap-6 rounded-card bg-white p-6 lg:min-h-73 lg:gap-[11px] lg:p-8">
                <blockquote className="flex flex-col gap-4">
                  <p className="t-quote">“{q.quote}”</p>
                  <p className="text-mute">{q.text}</p>
                </blockquote>
                <figcaption className="flex items-center gap-3.5 border-t border-line pt-[23px] lg:pt-3">
                  <Monogram initials={q.initials} tone={q.tone} className="size-12 text-[15px]" />
                  <span className="flex flex-col gap-0.5 leading-[1.4]">
                    <span className="font-medium">{q.name}</span>
                    <span className="t-small text-mute">{q.since}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <Pager now={view + 1} count={views} start={start} end={end} onMove={(step) => goTo((view + step) * visible)} what="Quotes" className="justify-end" />
      </div>
    </section>
  );
}
