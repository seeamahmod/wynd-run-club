import { useParams } from "react-router-dom";
import { NextPrevious } from "../components/NextPrevious";
import { Crumbs } from "../components/PageHead";
import { PersonLink } from "../components/PersonLink";
import { WyndPhoto } from "../components/Photo";
import { ConceptNote, TextLink } from "../components/ui";
import { articles } from "../data/journal";
import { bySlug, neighbours, paths } from "../data/types";
import { NotFound } from "./NotFound";

export function ArticlePage() {
  const article = bySlug(articles, useParams().slug);
  if (!article) return <NotFound />;
  const { previous, next } = neighbours(articles, article.slug);

  return (
    <article>
      <header className="wrap grid items-center gap-10 pt-24 md:pt-28 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:pt-33">
        <div>
          <Crumbs trail={[{ to: "/journal", label: "Journal" }]} />
          <h1 className="t-page mt-4 !text-[clamp(2.375rem,1.7rem+3vw,4.5rem)]">{article.title}</h1>
          <p className="t-small mt-6 text-mute">
            {article.topic} · {article.minutes} minute read
          </p>
        </div>
        <WyndPhoto name={article.photo} alt={article.alt} priority sizes="(min-width: 1024px) 560px, 100vw" frame="aspect-5/4 lg:aspect-square" />
      </header>
      <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_680px_1fr] lg:gap-10 lg:py-24">
        <div className="max-lg:order-last">
          <PersonLink slug={article.author} lead="Written by" className="under-header lg:sticky lg:flex-col lg:items-start" />
        </div>
        <div className="text-[18px] leading-[1.65]">
          <p className="t-statement !text-[clamp(1.5rem,1.35rem+0.7vw,1.875rem)] !leading-[1.35]">{article.intro}</p>
          {article.body.map((block) => (
            <section key={block.heading} className="mt-10">
              <h2 className="t-h3">{block.heading}</h2>
              {block.text && <p className="mt-3">{block.text}</p>}
              {block.list && (
                <ul className="mt-4 flex flex-col gap-2.5">
                  {block.list.map((item) => (
                    <li key={item} className="flex gap-4">
                      <span aria-hidden="true" className="mt-3 size-2 shrink-0 rounded-full bg-ochre" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <div className="mt-12 rounded-card bg-white p-6 md:p-8">
            <h2 className="t-small text-mute">Next step</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {article.next.map((n) => (
                <li key={n.to}>
                  <TextLink to={n.to}>{n.label}</TextLink>
                </li>
              ))}
            </ul>
          </div>
          <ConceptNote className="mt-8">General reading from a made up club, not medical or safety advice. Use your own judgement on the hill.</ConceptNote>
        </div>
      </div>
      <NextPrevious what="articles" previous={{ to: paths.article(previous.slug), name: previous.title }} next={{ to: paths.article(next.slug), name: next.title }} />
    </article>
  );
}
