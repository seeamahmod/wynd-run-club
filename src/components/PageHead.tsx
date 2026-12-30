import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon } from "./icons";
import { Eyebrow, Lines } from "./ui";

type Crumb = { to: string; label: string };

/** Where this page sits. The first step back is always one tap away. */
export const Crumbs = ({ trail }: { trail: readonly Crumb[] }) => (
  <nav aria-label="Breadcrumb">
    <ol className="t-small flex flex-wrap items-center text-mute">
      {trail.map((c) => (
        <li key={c.to}>
          <Link to={c.to} className="flex min-h-8 items-center gap-2 font-medium transition-colors duration-300 hover:text-heather">
            <ArrowLeftIcon size={12} strokeWidth={2} />
            {c.label}
          </Link>
        </li>
      ))}
    </ol>
  </nav>
);

/** First block of an inner page: the h1 on the left, a short text or tool on the right. */
export const PageHead = ({ label, title, intro, trail, children }: { label: string; title: string; intro: ReactNode; trail?: readonly Crumb[]; children?: ReactNode }) => (
  <header className="wrap pt-28 pb-10 md:pt-32 lg:pt-39 lg:pb-14">
    {trail ? <Crumbs trail={trail} /> : <Eyebrow>{label}</Eyebrow>}
    <div className="mt-6 flex flex-col justify-between gap-6 lg:mt-8 lg:flex-row lg:items-end lg:gap-16">
      <h1 className="t-page max-w-[13ch] lg:max-w-[820px]">
        <Lines text={title} />
      </h1>
      <div className="flex max-w-[560px] flex-col items-start gap-6 lg:max-w-[400px] lg:shrink-0 lg:pb-3">
        <p className="t-lead text-mute">{intro}</p>
        {children}
      </div>
    </div>
  </header>
);
