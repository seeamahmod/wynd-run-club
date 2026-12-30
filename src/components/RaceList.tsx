import { Link } from "react-router-dom";
import type { Race } from "../data/races";
import { paths } from "../data/types";
import { ArrowCircle, Chip } from "./ui";

const dots = { heather: "bg-heather", ochre: "bg-ochre", leaf: "bg-leaf", mute: "bg-mute" };

export const DateTile = ({ race, className = "bg-paper" }: { race: Race; className?: string }) => (
  <p className={`flex size-22 shrink-0 flex-col items-center justify-center rounded-tile ${className}`}>
    <span className="font-display text-[36px] leading-[1.2] font-medium tracking-[-0.03em]">{race.day}</span>
    <span className="t-tiny font-medium text-mute">{race.month}</span>
  </p>
);

export const RaceStatus = ({ race }: { race: Race }) => (
  <Chip tone="line" size="m" dot={dots[race.dot]}>
    {race.status}
  </Chip>
);

export const RaceList = ({ items, heading: Heading = "h3" }: { items: readonly Race[]; heading?: "h2" | "h3" }) => (
  <ul className="border-b border-line">
    {items.map((race) => (
      <li key={race.slug} data-reveal className="group relative grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 border-t border-line py-6 md:py-7 lg:grid-cols-[88px_1fr_auto_220px_48px] lg:gap-x-10 lg:pt-[27px] lg:max-desk:gap-x-6">
        <DateTile race={race} />
        <div className="flex flex-col gap-1.5">
          <Heading className="font-display text-[clamp(1.5rem,1.35rem+0.6vw,1.875rem)] leading-[1.2] font-medium tracking-[-0.03em]">
            <Link to={paths.race(race.slug)} className="transition-colors duration-300 after:absolute after:inset-0 group-hover:text-heather">
              {race.name}
            </Link>
          </Heading>
          <p className="t-15 text-mute">{race.place}</p>
        </div>
        <div className="flex flex-wrap gap-2 max-lg:col-span-2 lg:contents">
          <Chip tone="paper" size="m" className="justify-self-end">{race.spec}</Chip>
          <span className="flex">
            <RaceStatus race={race} />
          </span>
        </div>
        <ArrowCircle icon={17} className="size-12 bg-ink text-white group-hover:bg-heather max-lg:hidden" />
      </li>
    ))}
  </ul>
);
