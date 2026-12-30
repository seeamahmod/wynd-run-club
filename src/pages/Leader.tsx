import { useParams } from "react-router-dom";
import { NextPrevious } from "../components/NextPrevious";
import { Crumbs } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ConceptNote, TextLink } from "../components/ui";
import { leaders } from "../data/leaders";
import { races } from "../data/races";
import { routes } from "../data/routes";
import { runs } from "../data/runs";
import { bySlug, neighbours, paths } from "../data/types";
import { NotFound } from "./NotFound";

export function LeaderPage() {
  const person = bySlug(leaders, useParams().slug);
  if (!person) return <NotFound />;
  const { previous, next } = neighbours(leaders, person.slug);
  const leads = runs.filter((r) => r.leader === person.slug);
  const coaches = races.filter((r) => r.coach === person.slug);
  const route = bySlug(routes, person.route)!;
  const firstName = person.name.split(" ")[0];

  return (
    <article>
      <div className="wrap grid gap-10 pt-24 pb-18 md:pt-28 md:pb-24 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:pt-33 lg:pb-30">
        <div className="flex flex-col">
          <Crumbs trail={[{ to: "/leaders", label: "Leaders" }]} />
          <h1 className="t-page mt-4">{person.name}</h1>
          <p className="t-lead mt-4 text-mute">
            {person.role}. With the club since {person.since}.
          </p>
          <blockquote className="t-statement mt-10 text-heather lg:mt-auto lg:pt-10">“{person.quote}”</blockquote>
        </div>
        <div className="relative aspect-4/5 overflow-hidden rounded-photo bg-heather-soft max-lg:order-first max-lg:max-h-[560px] max-lg:w-full">
          <Photo name={person.photo} alt={person.alt} priority sizes="(min-width: 1024px) 560px, 100vw" />
        </div>
      </div>

      <div className="bg-white py-18 md:py-24 lg:py-30">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <section aria-labelledby="story" className="flex max-w-[600px] flex-col gap-4">
            <h2 id="story" className="t-h2 mb-2">
              {person.line}
            </h2>
            {person.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ul className="mt-6 border-b border-line">
              {leads.map((r) => (
                <li key={r.slug} className="flex justify-between gap-4 border-t border-line py-4">
                  <TextLink to={paths.run(r.slug)}>{r.name}</TextLink>
                  <span className="text-right text-mute">{r.when}</span>
                </li>
              ))}
              {coaches.map((r) => (
                <li key={r.slug} className="flex justify-between gap-4 border-t border-line py-4">
                  <TextLink to={paths.race(r.slug)}>{r.name}</TextLink>
                  <span className="text-right text-mute">Race build</span>
                </li>
              ))}
              <li className="flex justify-between gap-4 border-t border-line py-4">
                <TextLink to={paths.route(route.slug)}>{route.name}</TextLink>
                <span className="text-right text-mute">Favourite route</span>
              </li>
            </ul>
          </section>
          <section aria-labelledby="asks">
            <h2 id="asks" className="t-h3">
              Two questions for {firstName}
            </h2>
            <dl className="mt-6 flex flex-col gap-4">
              {person.asks.map((a) => (
                <div key={a.q} className="rounded-card bg-paper p-6 md:p-8">
                  <dt className="font-medium text-heather">{a.q}</dt>
                  <dd className="t-lead mt-3">{a.a}</dd>
                </div>
              ))}
            </dl>
            <ConceptNote className="mt-6">{firstName} is a made up person with a stock portrait.</ConceptNote>
          </section>
        </div>
      </div>
      <div className="pt-18 md:pt-24" />
      <NextPrevious what="leaders" previous={{ to: paths.leader(previous.slug), name: previous.name }} next={{ to: paths.leader(next.slug), name: next.name }} />
    </article>
  );
}
