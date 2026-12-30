import { useState } from "react";
import { Link } from "react-router-dom";
import { MiniElevation } from "../components/Elevation";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ArrowCircle, ConceptNote, Tabs } from "../components/ui";
import { routes, type Route } from "../data/routes";
import { paths } from "../data/types";

const orders = {
  club: { label: "Club order", sort: () => 0 },
  km: { label: "Shortest", sort: (a: Route, b: Route) => a.km - b.km },
  climb: { label: "Flattest", sort: (a: Route, b: Route) => a.climb - b.climb },
};
type Order = keyof typeof orders;

export function RoutesPage() {
  const [order, setOrder] = useState<Order>("club");
  const sorted = [...routes].sort(orders[order].sort);
  return (
    <>
      <PageHead
        label="Routes"
        title={"Eight ways round\na hilly city."}
        intro="All the profiles below share one scale. That is why the canal looks like a table and the Pentlands look like a warning."
      />
      <section aria-label="All routes" className="wrap pb-18 md:pb-24 lg:pb-30">
        <Tabs label="Sort the routes" value={order} onChange={setOrder} options={(Object.keys(orders) as Order[]).map((o) => ({ value: o, label: orders[o].label }))} />
        <ul className="mt-6 flex flex-col gap-3">
          {sorted.map((r) => (
            <li key={r.slug} className="group relative grid items-center gap-x-8 gap-y-5 rounded-card bg-white p-4 md:grid-cols-[200px_1fr] lg:grid-cols-[180px_1.1fr_1.5fr_150px_48px] lg:pr-8">
              <div className="relative aspect-16/9 overflow-hidden rounded-2xl md:aspect-3/2">
                <Photo name={r.photo} alt={r.alt} sizes="(min-width: 768px) 200px, 90vw" className="transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.04]" />
              </div>
              <div className="max-md:px-2">
                <h2 className="t-h3">
                  <Link to={paths.route(r.slug)} className="transition-colors duration-300 after:absolute after:inset-0 after:rounded-card group-hover:text-heather">
                    {r.name}
                  </Link>
                </h2>
                <p className="mt-1.5 text-mute">{r.line}</p>
              </div>
              <MiniElevation route={r} className="h-16 md:max-lg:col-span-2 lg:h-24" />
              <dl className="flex gap-6 max-md:px-2 md:max-lg:col-span-2 lg:flex-col lg:gap-1">
                <div className="flex gap-2">
                  <dt className="sr-only">Distance</dt>
                  <dd className="font-medium">{r.km} km</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="sr-only">Climb</dt>
                  <dd className="text-mute">about {r.climb} m up</dd>
                </div>
              </dl>
              <ArrowCircle icon={16} className="size-12 bg-paper group-hover:bg-ink group-hover:text-white max-lg:hidden" />
            </li>
          ))}
        </ul>
        <ConceptNote className="mt-8 max-w-[760px]">Distances, heights and climbs are rounded and approximate, drawn by hand from a handful of points. They are here to compare routes, not to navigate by. Take a proper map.</ConceptNote>
      </section>
    </>
  );
}
