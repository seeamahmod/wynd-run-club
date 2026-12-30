import { useParams } from "react-router-dom";
import { NextPrevious } from "../components/NextPrevious";
import { Crumbs } from "../components/PageHead";
import { PersonLink } from "../components/PersonLink";
import { WyndPhoto } from "../components/Photo";
import { DateTile, RaceStatus } from "../components/RaceList";
import { ButtonLink, Checklist, Chip, ConceptNote, TextLink } from "../components/ui";
import { groups } from "../data/groups";
import { races } from "../data/races";
import { bySlug, neighbours, paths } from "../data/types";
import { NotFound } from "./NotFound";

export function RacePage() {
  const race = bySlug(races, useParams().slug);
  if (!race) return <NotFound />;
  const group = bySlug(groups, race.group)!;
  const { previous, next } = neighbours(races, race.slug);
  const longest = Math.max(...race.build.map((w) => w.long));

  return (
    <article>
      <header className="wrap pt-24 pb-12 md:pt-28 lg:pt-33 lg:pb-16">
        <Crumbs trail={[{ to: "/races", label: "Race calendar" }]} />
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
          <DateTile race={race} className="bg-white md:mt-3" />
          <div>
            <h1 className="t-page">{race.name}</h1>
            <p className="t-lead mt-4 text-mute">{race.line}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[race.place, race.spec].map((t) => (
                <li key={t} className="flex">
                  <Chip size="m">{t}</Chip>
                </li>
              ))}
              <li className="flex">
                <RaceStatus race={race} />
              </li>
            </ul>
          </div>
        </div>
      </header>

      <section aria-labelledby="build" className="bg-white py-18 md:py-24 lg:py-30">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 id="build" className="t-h2 max-w-[620px]">
              The eight week build
            </h2>
            <p className="max-w-90 text-mute">The bar is your long run. The line under it is the one harder session. Every other run that week is easy.</p>
          </div>
          <ol className="mt-10 grid gap-2 lg:mt-14 lg:grid-cols-8 lg:gap-3">
            {race.build.map((week, i) => (
              <li key={i} className="grid grid-cols-[64px_1fr] items-center gap-x-4 gap-y-1 border-t border-line py-4 lg:flex lg:flex-col lg:items-stretch lg:border-0 lg:py-0">
                <span className="t-small text-mute max-lg:row-span-2">Week {i + 1}</span>
                <span className="flex items-center gap-3 lg:h-56 lg:flex-col-reverse lg:items-stretch lg:justify-start lg:gap-2">
                  <span aria-hidden="true" style={{ "--share": `${(week.long / longest) * 100}%` } as React.CSSProperties} className={`h-3 w-(--share) max-w-[70%] rounded-full lg:h-(--share) lg:max-h-[86%] lg:w-full lg:max-w-none lg:rounded-2xl ${i === 7 ? "bg-ochre" : i === 3 ? "bg-heather-soft" : "bg-heather"}`} />
                  <span className="font-medium whitespace-nowrap">{week.long} km</span>
                </span>
                <span className="t-small text-mute lg:mt-2">{week.session}</span>
              </li>
            ))}
          </ol>
          <p className="t-small mt-8 max-w-[760px] text-mute">A general plan for people who already run regularly, not medical or personal advice. If something hurts, stop and see a physio or your GP. Week 8 shows race week, including the race effort.</p>
        </div>
      </section>

      <section aria-labelledby="about" className="wrap grid items-center gap-10 py-18 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:py-30">
        <div>
          <h2 id="about" className="t-h2">
            What to expect
          </h2>
          <div className="mt-6 flex max-w-[600px] flex-col gap-4">
            {race.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h3 className="t-h3 mt-12">What to carry</h3>
          <Checklist items={race.kit} className="mt-6 [&_li>span]:bg-white" />
          <p className="t-small mt-5 text-mute">The organiser's own kit list always comes first.</p>
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-line pt-8">
            <PersonLink slug={race.coach} lead="Runs this build" />
          </div>
          <p className="mt-6 text-mute">
            Best for the <TextLink to={paths.group(group.slug)} className="text-ink">{group.name} group</TextLink> and up. The build comes with <TextLink to="/membership" className="text-ink">Club membership</TextLink>.
          </p>
          <ButtonLink to="/contact?topic=race" className="mt-8">
            Ask about this race
          </ButtonLink>
          <ConceptNote className="mt-8">An invented race with a sample date. Please do not turn up.</ConceptNote>
        </div>
        <WyndPhoto name={race.photo} alt={race.alt} sizes="(min-width: 1024px) 560px, 100vw" frame="aspect-4/5 max-lg:order-first max-lg:aspect-4/3" />
      </section>
      <NextPrevious what="races" previous={{ to: paths.race(previous.slug), name: previous.name }} next={{ to: paths.race(next.slug), name: next.name }} />
    </article>
  );
}
