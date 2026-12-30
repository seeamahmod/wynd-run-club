import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { RunCard } from "../components/RunCard";
import { ButtonLink, ConceptNote, Tabs, TextLink } from "../components/ui";
import { runs, terrains, weekDays, weeklyRuns, type Terrain } from "../data/runs";
import { paths } from "../data/types";

type Filter = "All" | Terrain;

export function RunsPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? runs : runs.filter((r) => r.terrain === filter);
  const count = (t: Filter) => (t === "All" ? runs.length : runs.filter((r) => r.terrain === t).length);

  return (
    <>
      <PageHead label="Runs" title={"Six runs a week,\nand two extras."} intro="Your first three are free, whichever ones you pick. Every run has a leader at the front and another one at the back.">
        <ButtonLink to="/first-run">Join a free run</ButtonLink>
      </PageHead>

      <section aria-labelledby="week" className="wrap pb-18 lg:pb-24">
        <h2 id="week" className="sr-only">
          The week, day by day
        </h2>
        <ol className="grid gap-2 lg:grid-cols-7">
          {weekDays.map((day) => {
            const run = weeklyRuns.find((r) => r.day === day);
            return (
              <li key={day} className="flex">
                {run ? (
                  <Link to={paths.run(run.slug)} className="group flex w-full items-center justify-between gap-4 rounded-tile bg-white p-5 transition-colors duration-300 hover:bg-heather-soft lg:min-h-52 lg:flex-col lg:items-start">
                    <span className="t-small w-24 font-medium text-mute-deep lg:w-auto">{day}</span>
                    <span className="grow lg:grow-0">
                      <span className="block text-[18px] leading-[1.25] font-medium">{run.name}</span>
                      <span className="t-small mt-1 block text-mute-deep">
                        {run.time} · {run.chips[0]}
                      </span>
                    </span>
                  </Link>
                ) : (
                  <p className="flex w-full items-center gap-4 rounded-tile border border-line p-5 lg:min-h-52 lg:flex-col lg:items-start lg:justify-between">
                    <span className="t-small w-24 shrink-0 font-medium text-mute lg:w-auto">{day}</span>
                    <span className="t-small text-mute">No run. Legs up, or strength class for coached members.</span>
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ConceptNote className="mt-6 max-w-[720px]">This is a sample timetable for a made up club. Days, times, places left and leaders are not real, so please do not wait for us in the rain.</ConceptNote>
      </section>

      <section aria-labelledby="all-runs" className="bg-white py-18 md:py-24 lg:py-30">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="all-runs" className="t-h2">
              Pick by ground.
            </h2>
            <Tabs
              label="Kind of run"
              value={filter}
              onChange={setFilter}
              className="self-start !bg-paper"
              options={(["All", ...terrains] as Filter[]).map((t) => ({ value: t, label: `${t} ${count(t)}` }))}
            />
          </div>
          <p aria-live="polite" className="sr-only">
            {shown.length} runs shown
          </p>
          <ul className="mt-10 grid gap-x-4 gap-y-12 sm:grid-cols-2 md:gap-x-6 lg:mt-14 lg:grid-cols-3 desk:grid-cols-4">
            {shown.map((run) => (
              <li key={run.slug} className="[&_li>span]:bg-paper">
                <RunCard run={run} number={String(runs.indexOf(run) + 1).padStart(2, "0")} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="weather" className="section-y">
        <div className="wrap grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 id="weather" className="t-h2">
            If the weather turns, we say so.
          </h2>
          <div className="flex max-w-[560px] flex-col gap-5 text-mute">
            <p>The leader checks the forecast the evening before. By nine, each run is on, moved to lower ground, or off. Rain on its own has never stopped anything.</p>
            <p>
              Read <TextLink to="/safety" className="text-ink">how we decide and what to carry</TextLink>, or look at <TextLink to="/routes" className="text-ink">the routes</TextLink> to see where the easy ways out are.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
