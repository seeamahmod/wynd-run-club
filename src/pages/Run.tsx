import { useParams } from "react-router-dom";
import { MiniElevation } from "../components/Elevation";
import { Facts } from "../components/Facts";
import { NextPrevious } from "../components/NextPrevious";
import { Crumbs } from "../components/PageHead";
import { PersonLink } from "../components/PersonLink";
import { WyndPhoto } from "../components/Photo";
import { ButtonLink, Checklist, Chip, ConceptNote, TextLink } from "../components/ui";
import { groups } from "../data/groups";
import { routes } from "../data/routes";
import { runs } from "../data/runs";
import { bySlug, neighbours, paths } from "../data/types";
import { NotFound } from "./NotFound";

export function RunPage() {
  const run = bySlug(runs, useParams().slug);
  if (!run) return <NotFound />;
  const route = bySlug(routes, run.route)!;
  const { previous, next } = neighbours(runs, run.slug);

  return (
    <article>
      <div className="wrap grid items-start gap-10 pt-24 pb-18 md:pt-28 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:pt-33 lg:pb-30 desk:grid-cols-[560px_1fr] desk:gap-20">
        <WyndPhoto name={run.photo} alt={run.alt} priority sizes="(min-width: 1024px) 560px, 100vw" frame="under-header aspect-4/5 w-full max-lg:max-h-[620px] lg:sticky" />
        <div>
          <Crumbs trail={[{ to: "/runs", label: "Runs" }]} />
          <h1 className="t-page mt-4">{run.name}</h1>
          <p className="t-lead mt-5 text-mute">{run.line}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {[run.when, ...run.chips].map((c) => (
              <li key={c} className="flex">
                <Chip size="m">{c}</Chip>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink to={paths.book(run.slug)}>Come to this one</ButtonLink>
            <p className="t-small text-mute">{run.badge}. First three runs free.</p>
          </div>

          <div className="mt-12 flex max-w-[620px] flex-col gap-4">
            {run.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <Facts
            className="mt-10"
            items={[
              { name: "When", value: `${run.rhythmText}, ${run.time}` },
              { name: "Meet", value: run.meet },
              { name: "How long", value: run.length },
              {
                name: "Groups",
                value: run.groups.map((slug, i) => (
                  <span key={slug}>
                    {i > 0 && ", "}
                    <TextLink to={paths.group(slug)}>{bySlug(groups, slug)!.name}</TextLink>
                  </span>
                )),
              },
            ]}
          />

          <h2 className="t-h3 mt-14">How it goes</h2>
          <ol className="mt-6">
            {run.plan.map((p, i) => (
              <li key={p.time} className="relative grid grid-cols-[64px_1fr] gap-5 pb-7 last:pb-0">
                <span className="font-medium text-heather tabular-nums">{p.time}</span>
                <span className="relative pl-7">
                  <span aria-hidden="true" className={`absolute top-1.5 left-0 size-2.5 rounded-full ${i === run.plan.length - 1 ? "bg-ochre" : "bg-heather"}`} />
                  {i < run.plan.length - 1 && <span aria-hidden="true" className="absolute top-5 -bottom-6 left-[4.5px] w-px bg-line" />}
                  {p.what}
                </span>
              </li>
            ))}
          </ol>

          <h2 className="t-h3 mt-14">Bring</h2>
          <Checklist items={run.bring} className="mt-6 [&_li>span]:bg-white" />

          <PersonLink slug={run.leader} lead="Your leader" className="mt-14 border-t border-line pt-8" />
          <ConceptNote className="mt-8">Sample run for a concept website. The meeting time is not real.</ConceptNote>
        </div>
      </div>

      <section aria-labelledby="route" className="bg-white py-18 md:py-24">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col items-start gap-5">
            <h2 id="route" className="t-h2">
              The route: {route.name}
            </h2>
            <p className="max-w-[440px] text-mute">
              {route.line} About {route.km} km with {route.climb} m of climbing.
            </p>
            <ButtonLink to={paths.route(route.slug)} tone="outline">
              See the route
            </ButtonLink>
          </div>
          <MiniElevation route={route} className="h-44 rounded-card bg-paper md:h-60" />
        </div>
      </section>
      <div className="pt-18 md:pt-24" />
      <NextPrevious what="runs" previous={{ to: paths.run(previous.slug), name: previous.name }} next={{ to: paths.run(next.slug), name: next.name }} />
    </article>
  );
}
