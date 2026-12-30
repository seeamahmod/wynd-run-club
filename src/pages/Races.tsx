import { useState } from "react";
import { PageHead } from "../components/PageHead";
import { RaceList } from "../components/RaceList";
import { ConceptNote, Tabs, TextLink } from "../components/ui";
import { races, type Race } from "../data/races";

type Filter = "All" | Race["kind"];
const filters: Filter[] = ["All", "Hill", "Road", "Relay"];

export function RacesPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? races : races.filter((r) => r.kind === filter);
  return (
    <>
      <PageHead label="Race calendar" title={"Eight races,\nno pressure."} intro="Nobody has to race. If you want to, choose one, count back eight weeks and we will run the build with you." />
      <section aria-label="The calendar" className="wrap pb-18 md:pb-24">
        <Tabs label="Kind of race" value={filter} onChange={setFilter} options={filters.map((f) => ({ value: f, label: f }))} />
        <div className="mt-8 [&_li>p]:bg-white [&_.bg-paper]:bg-white">
          <RaceList items={shown} heading="h2" />
        </div>
        <ConceptNote className="mt-8 max-w-[760px]">All eight races are invented for this concept, with sample dates and places. They have no link to real events in the same hills. For those, look at the calendars of scottishathletics and Scottish Hill Runners.</ConceptNote>
      </section>

      <section aria-labelledby="build" className="bg-white py-18 md:py-24 lg:py-30">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <h2 id="build" className="t-h2">
            How an eight week build works
          </h2>
          <ol className="border-b border-line">
            {[
              ["Weeks 1 to 3", "Get used to it", "One harder session and one longer run each week. The rest is easy, and we mean easy."],
              ["Week 4", "Back off", "Less of everything. This is the week people skip, and the week that makes the others work."],
              ["Weeks 5 to 7", "Make it look like the race", "Same ground, same kit, same breakfast. By now the race should hold no surprises, apart from the weather."],
              ["Week 8", "Arrive rested", "A couple of short runs, an early night, and a last look at the map."],
            ].map(([when, title, text]) => (
              <li key={when} className="grid gap-2 border-t border-line py-6 md:grid-cols-[150px_1fr] md:gap-6">
                <span className="text-heather">{when}</span>
                <span>
                  <span className="t-step block">{title}</span>
                  <span className="mt-1 block text-mute">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <p className="wrap mt-10 text-mute">
          New to hills? Read <TextLink to="/journal/map-before-battery" className="text-ink">the map does not run out of battery</TextLink> and <TextLink to="/safety" className="text-ink">what to carry</TextLink> first.
        </p>
      </section>
    </>
  );
}
