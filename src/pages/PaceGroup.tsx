import { useParams } from "react-router-dom";
import { NextPrevious } from "../components/NextPrevious";
import { Crumbs } from "../components/PageHead";
import { PersonLink } from "../components/PersonLink";
import { ButtonLink, Checklist, TextLink } from "../components/ui";
import { groups, paceText, timeFor } from "../data/groups";
import { leaders } from "../data/leaders";
import { runs } from "../data/runs";
import { bySlug, neighbours, paths } from "../data/types";
import { NotFound } from "./NotFound";

export function PaceGroupPage() {
  const group = bySlug(groups, useParams().slug);
  if (!group) return <NotFound />;
  const leader = bySlug(leaders, group.leader)!;
  const { previous, next } = neighbours(groups, group.slug);
  const first = runs.find((r) => r.groups.includes(group.slug))!;

  return (
    <article>
      <header className="wrap grid items-end gap-10 pt-24 pb-14 md:pt-28 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:pt-33 lg:pb-20">
        <div>
          <Crumbs trail={[{ to: "/pace-groups", label: "Pace groups" }]} />
          <h1 className="t-page mt-4">{group.name}</h1>
          <p className="t-lead mt-4 max-w-[480px] text-mute">{group.line}</p>
          <ButtonLink to={paths.book(first.slug)} className="mt-8">
            Try {group.name} for free
          </ButtonLink>
        </div>
        <div className="rounded-photo bg-white p-6 md:p-10">
          <p className="t-small text-mute">Easy pace on the flat</p>
          <p className="mt-2 flex items-baseline gap-3">
            <span className="font-display text-[clamp(4.5rem,3.4rem+4.8vw,7.5rem)] leading-none font-medium tracking-[-0.05em]">{paceText(group.seconds)}</span>
            <span className="text-mute">per km</span>
          </p>
          <div aria-hidden="true" className="mt-8 h-2 overflow-hidden rounded-full bg-line">
            <div data-bar className="h-full rounded-full bg-heather" style={{ width: `${group.bar}%` }} />
          </div>
          <p className="mt-5 flex flex-wrap justify-between gap-x-6 gap-y-1">
            <span>{group.distance} per run</span>
            <span className="text-mute">10 km in {timeFor(10, group.seconds)}</span>
          </p>
        </div>
      </header>

      <section aria-labelledby="like" className="bg-white py-18 md:py-24 lg:py-30">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <h2 id="like" className="t-h2">
              What it is like
            </h2>
            {group.about.map((p) => (
              <p key={p} className="max-w-[560px]">
                {p}
              </p>
            ))}
            <p className="max-w-[560px] text-mute">On climbs: {group.climbs}</p>
          </div>
          <div>
            <h2 className="t-h3">This is you if</h2>
            <Checklist items={group.suits} className="mt-6 !text-[16px]" />
            <h2 className="t-h3 mt-12">Not quite there?</h2>
            <p className="mt-4 text-mute">
              {group.notYet} Or take <TextLink to="/pace-groups/quiz" className="text-ink">the pace quiz</TextLink>.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="usual" className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <h2 id="usual" className="t-h2">
              A usual week
            </h2>
            <dl className="mt-8 border-b border-line">
              {group.week.map((w) => (
                <div key={w.day} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[160px_1fr]">
                  <dt className="font-medium">{w.day}</dt>
                  <dd className="text-mute">{w.what}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-mute">The other days are for rest, work and washing kit.</p>
          </div>
          <figure className="flex flex-col justify-between gap-8 rounded-photo bg-heather-soft p-6 md:p-10">
            <blockquote className="t-statement">“{leader.quote}”</blockquote>
            <figcaption>
              <PersonLink slug={leader.slug} className="[&_.text-mute]:text-mute-deep" />
            </figcaption>
          </figure>
        </div>
      </section>
      <NextPrevious what="groups" previous={{ to: paths.group(previous.slug), name: previous.name }} next={{ to: paths.group(next.slug), name: next.name }} />
    </article>
  );
}
