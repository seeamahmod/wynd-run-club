import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Chip, Tabs } from "../components/ui";
import { articles, topics, type Article } from "../data/journal";
import { leaders } from "../data/leaders";
import { bySlug, paths } from "../data/types";

type Filter = "All" | Article["topic"];

const Meta = ({ article }: { article: Article }) => (
  <p className="t-small text-mute">
    {bySlug(leaders, article.author)!.name} · {article.minutes} min
  </p>
);

const TitleLink = ({ article }: { article: Article }) => (
  <Link to={paths.article(article.slug)} className="transition-colors duration-300 after:absolute after:inset-0 after:rounded-card group-hover:text-heather">
    {article.title}
  </Link>
);

export function JournalPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [lead, ...rest] = filter === "All" ? articles : articles.filter((a) => a.topic === filter);
  return (
    <>
      <PageHead label="Journal" title={"Written after\na shower."} intro="Notes from the leaders on hills, weather, training and breakfast. Short enough to read on the bus back from Leith." />
      <section aria-label="Articles" className="wrap pb-18 md:pb-24 lg:pb-30">
        <Tabs label="Topic" value={filter} onChange={setFilter} className="max-w-full overflow-x-auto" options={(["All", ...topics] as Filter[]).map((t) => ({ value: t, label: t }))} />
        <article className="group relative mt-8 grid overflow-hidden rounded-photo bg-white lg:grid-cols-[1.2fr_1fr]">
          <div className="relative aspect-5/4 lg:aspect-auto lg:min-h-[480px]">
            <Photo name={lead.photo} alt={lead.alt} sizes="(min-width: 1024px) 720px, 100vw" priority />
          </div>
          <div className="flex flex-col justify-between gap-8 p-6 md:p-10 lg:p-12">
            <Chip tone="heather" className="self-start">{lead.topic}</Chip>
            <div className="flex flex-col gap-5">
              <h2 className="t-h2">
                <TitleLink article={lead} />
              </h2>
              <p className="text-mute">{lead.intro}</p>
              <Meta article={lead} />
            </div>
          </div>
        </article>
        <ul className="mt-12 border-b border-line lg:mt-16">
          {rest.map((a) => (
            <li key={a.slug} className="group relative grid grid-cols-[96px_1fr] items-center gap-x-5 gap-y-3 border-t border-line py-6 md:grid-cols-[180px_1fr] md:gap-x-10 lg:grid-cols-[180px_1.2fr_1fr_180px]">
              <div className="relative aspect-square overflow-hidden rounded-2xl md:aspect-4/3">
                <Photo name={a.photo} alt={a.alt} sizes="180px" />
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-[clamp(1.25rem,1.1rem+0.7vw,1.75rem)] leading-[1.2] font-medium tracking-[-0.03em]">
                  <TitleLink article={a} />
                </h2>
                <p className="t-small text-heather">{a.topic}</p>
              </div>
              <p className="t-15 text-mute max-lg:hidden">{a.intro.split(". ")[0].replace(/\.$/, "")}.</p>
              <div className="lg:justify-self-end max-lg:col-start-2">
                <Meta article={a} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
