import { useParams } from "react-router-dom";
import { Elevation } from "../components/Elevation";
import { CoffeeIcon, PinIcon } from "../components/icons";
import { NextPrevious } from "../components/NextPrevious";
import { Crumbs } from "../components/PageHead";
import { WyndPhoto } from "../components/Photo";
import { ButtonLink, ConceptNote, TextLink } from "../components/ui";
import { photo } from "../data/photos";
import { routes } from "../data/routes";
import { runs } from "../data/runs";
import { bySlug, neighbours, paths } from "../data/types";
import { NotFound } from "./NotFound";

export function RoutePage() {
  const route = bySlug(routes, useParams().slug);
  if (!route) return <NotFound />;
  const { previous, next } = neighbours(routes, route.slug);
  const used = runs.filter((r) => r.route === route.slug);
  const { width, height } = photo(route.photo);
  const wide = width > height;

  return (
    <article key={route.slug}>
      <header className="wrap pt-24 md:pt-28 lg:pt-33">
        <Crumbs trail={[{ to: "/routes", label: "Routes" }]} />
        <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h1 className="t-page">{route.name}</h1>
            <p className="t-lead mt-4 text-mute">{route.line}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-4 lg:pb-2">
            {[
              ["Distance", `${route.km} km`],
              ["Climb", `about ${route.climb} m`],
              ["Highest", route.high],
              ["Shape", route.shape],
            ].map(([name, value]) => (
              <div key={name}>
                <dt className="t-small text-mute">{name}</dt>
                <dd className="mt-1 max-w-[150px] font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section aria-labelledby="profile" className="wrap mt-10 lg:mt-14">
        <h2 id="profile" className="sr-only">
          Elevation profile
        </h2>
        <Elevation route={route} />
        <p className="t-small mt-4 text-mute">Move along the line to see how far and how high. Heights are approximate.</p>
      </section>

      <section aria-labelledby="about" className={`wrap grid items-center gap-10 py-18 md:py-24 lg:gap-20 lg:py-30 ${wide ? "lg:grid-cols-[1.35fr_1fr]" : "lg:grid-cols-[1fr_1.15fr]"}`}>
        <WyndPhoto name={route.photo} alt={route.alt} sizes="(min-width: 1024px) 760px, 100vw" frame={wide ? "aspect-4/3" : "aspect-4/5 max-lg:max-h-[640px]"} />
        <div className="flex flex-col gap-5">
          <h2 id="about" className="t-h2">
            What it is like
          </h2>
          {route.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="text-mute">Underfoot: {route.surface.charAt(0).toLowerCase() + route.surface.slice(1)}.</p>
          {used.map((r) => (
            <p key={r.slug} className="border-t border-line pt-5">
              We run it here: <TextLink to={paths.run(r.slug)}>{r.name}</TextLink>, {r.rhythmText.charAt(0).toLowerCase() + r.rhythmText.slice(1)}.
            </p>
          ))}
        </div>
      </section>

      <section aria-labelledby="plan" className="bg-white py-18 md:py-24 lg:py-30">
        <div className="wrap">
          <h2 id="plan" className="t-h2">
            Getting there, and getting out
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 lg:mt-14 lg:grid-cols-[1.2fr_1fr_1fr]">
            <div className="flex flex-col gap-3 rounded-card bg-paper p-6 md:p-8">
              <PinIcon size={22} className="text-heather" />
              <h3 className="t-step mt-2">Start</h3>
              <p className="font-medium">{route.start}</p>
              <p className="text-mute">{route.arrive}</p>
            </div>
            <div className="on-dark flex flex-col gap-3 rounded-card bg-forest p-6 text-white md:p-8">
              <h3 className="t-step">Escape points</h3>
              <ul className="flex flex-col gap-3 text-on-forest">
                {route.escape.map((e) => (
                  <li key={e} className="border-t border-white/16 pt-3">
                    {e}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 rounded-card bg-heather-soft p-6 md:p-8 md:max-lg:col-span-2">
              <CoffeeIcon size={22} className="text-heather-deep" />
              <h3 className="t-step mt-2">Coffee stop</h3>
              <p>{route.coffee}</p>
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
            <p className="max-w-[760px]">
              <strong className="font-medium">Please note.</strong> {route.care}
            </p>
            <ButtonLink to={used[0] ? paths.book(used[0].slug) : paths.book()}>Run it with us</ButtonLink>
          </div>
          <ConceptNote className="mt-8 max-w-[760px]">The place is real, the club is not. Numbers are rounded. Check signs, closures and the forecast on the day.</ConceptNote>
        </div>
      </section>
      <div className="pt-18 md:pt-24" />
      <NextPrevious what="routes" previous={{ to: paths.route(previous.slug), name: previous.name }} next={{ to: paths.route(next.slug), name: next.name }} />
    </article>
  );
}
