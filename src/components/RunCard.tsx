import { Link } from "react-router-dom";
import type { Run } from "../data/runs";
import { paths } from "../data/types";
import { PinIcon } from "./icons";
import { Photo } from "./Photo";
import { ArrowCircle, Chip } from "./ui";

/** Photo card of a run. The whole card is one link. */
export const RunCard = ({ run, number, className = "" }: { run: Run; number: string; className?: string }) => (
  <article className={`group relative flex flex-col gap-5 ${className}`}>
    <div className="relative flex aspect-5/6 flex-col justify-between overflow-hidden rounded-card p-4">
      <Photo name={run.photo} alt={run.alt} sizes="(min-width: 768px) 400px, 82vw" className="origin-top transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.03]" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-transparent from-60% to-[#1f1a21]/60" />
      <div className="relative flex flex-wrap items-start justify-between gap-2">
        <Chip>{run.when}</Chip>
        <Chip tone="shade" dot="bg-ochre">{run.badge}</Chip>
      </div>
      <div className="relative flex items-center justify-between">
        <Chip tone="glass">{run.terrain}</Chip>
        <span aria-hidden="true" className="t-small font-medium text-white">{number}</span>
      </div>
    </div>
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="t-h4">
          <Link to={paths.run(run.slug)} className="after:absolute after:inset-0 after:rounded-card">
            {run.name}
          </Link>
        </h3>
        <ArrowCircle className="size-10 border border-line group-hover:border-ink group-hover:bg-ink group-hover:text-white" />
      </div>
      <p className="flex items-center gap-1.5 text-[15px] leading-[22px] text-mute">
        <PinIcon size={16} className="shrink-0" />
        {run.place}
      </p>
      <ul className="flex flex-wrap gap-1.5">
        {run.chips.map((c) => (
          <li key={c} className="flex">
            <Chip>{c}</Chip>
          </li>
        ))}
      </ul>
    </div>
  </article>
);
