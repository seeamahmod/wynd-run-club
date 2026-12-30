import { useState } from "react";
import { Link } from "react-router-dom";
import { BasketLink } from "../components/BasketLink";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ConceptNote, Tabs } from "../components/ui";
import { kitItems, pounds, type KitItem } from "../data/kit";
import { paths } from "../data/types";

type Filter = "All" | KitItem["kind"];

export function KitPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? kitItems : kitItems.filter((k) => k.kind === filter);
  return (
    <>
      <PageHead label="Club kit" title={"Useful things,\nat cost."} intro="Nine things we wear, carry or drink from. No logos, because we never agreed on one.">
        <BasketLink />
      </PageHead>
      <section aria-label="All kit" className="wrap pb-18 md:pb-24 lg:pb-30">
        <Tabs label="Kind of kit" value={filter} onChange={setFilter} options={(["All", "Wear", "Carry"] as Filter[]).map((f) => ({ value: f, label: f }))} />
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-3 lg:gap-y-14">
          {shown.map((k) => (
            <li key={k.slug} className="group relative">
              <div className="relative aspect-square overflow-hidden rounded-card bg-white">
                <Photo name={k.photo} alt={k.alt} sizes="(min-width: 1024px) 424px, 45vw" className="transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.03]" />
              </div>
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4">
                <h2 className="text-[18px] leading-[1.3] font-medium md:text-[22px]">
                  <Link to={paths.kit(k.slug)} className="transition-colors duration-300 after:absolute after:inset-0 after:rounded-card group-hover:text-heather">
                    {k.name}
                  </Link>
                </h2>
                <p className="font-medium md:text-[18px]">{pounds(k.price)}</p>
              </div>
              <p className="t-15 mt-1 text-mute">{k.line}</p>
            </li>
          ))}
        </ul>
        <ConceptNote className="mt-14 max-w-[720px]">Sample products for a concept shop. You can fill the basket, but nothing can be ordered or paid for.</ConceptNote>
      </section>
    </>
  );
}
