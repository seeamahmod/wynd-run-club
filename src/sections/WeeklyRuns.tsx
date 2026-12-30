import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { RunCard } from "../components/RunCard";
import { ButtonLink, Pager, SectionHead, Tabs } from "../components/ui";
import { runs, terrains, type Terrain } from "../data/runs";
import { paths } from "../data/types";
import { useRail } from "../lib/useRail";

type Filter = "All" | Terrain;
const filters: { value: Filter; label: string }[] = [{ value: "All", label: "All runs" }, ...terrains.map((t) => ({ value: t, label: t }))];

export function WeeklyRuns() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? runs : runs.filter((r) => r.terrain === filter);
  const rail = useRef<HTMLUListElement>(null);
  const { index, start, end, goTo } = useRail(rail, shown.length);

  const choose = (next: Filter) => {
    setFilter(next);
    goTo(0, true);
  };

  return (
    <section data-section="03" className="section-y">
      <div className="wrap">
        <SectionHead label="Weekly runs" count="02" title={"Six runs a week.\nPick your hill."}>
          <div className="flex flex-col gap-5 lg:items-end">
            <Tabs label="Kind of run" options={filters} value={filter} onChange={choose} className="self-start lg:self-end" />
            <Pager now={index + 1} count={shown.length} start={start} end={end} onMove={(step) => goTo(index + step)} what="Run" className="max-lg:justify-between" />
          </div>
        </SectionHead>
      </div>
      <ul ref={rail} data-stagger tabIndex={0} aria-label="Runs, swipe sideways" className="rail mt-10 gap-4 md:gap-6 lg:mt-14">
        {shown.map((run) => (
          <li key={run.slug} className="w-[82vw] max-w-100 shrink-0 snap-start">
            <RunCard run={run} number={String(runs.indexOf(run) + 1).padStart(2, "0")} />
          </li>
        ))}
        {/* As wide as the space next to the last card, so every card can reach the starting line. */}
        <li className="w-[82vw] max-w-100 shrink-0 snap-end lg:w-[calc(100%-2*var(--edge)-424px)] lg:max-w-none">
          <WeekPanel />
        </li>
      </ul>
    </section>
  );
}

const WeekPanel = () => (
  <div className="flex h-full flex-col justify-between gap-8 rounded-card bg-white p-6 lg:p-10">
    <div>
      <h3 className="t-h3">The whole week on one card</h3>
      <ul className="mt-5 flex flex-col">
        {runs.map((r) => (
          <li key={r.slug} className="border-t border-line">
            <Link to={paths.run(r.slug)} className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-2.5 transition-colors duration-300 hover:text-heather lg:grid-cols-[180px_1fr_auto]">
              <span className="t-small text-mute max-lg:col-start-1">{r.when}</span>
              <span className="font-medium max-lg:col-start-1">{r.name}</span>
              <span className="t-small text-mute max-lg:col-start-2 max-lg:row-span-2 max-lg:row-start-1">{r.terrain}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <ButtonLink to="/runs" className="self-start">
      See all runs
    </ButtonLink>
  </div>
);
