import { Link } from "react-router-dom";
import { groups, paceText } from "../data/groups";
import { leaders } from "../data/leaders";
import { bySlug, paths } from "../data/types";
import { ArrowCircle, Monogram } from "./ui";

const columns = "lg:grid lg:grid-cols-[300fr_320fr_200fr_260fr_176fr] lg:items-center";

/** The four groups. Rows of a table on wide screens, one card each on small ones. */
export const PaceTable = ({ tone = "bg-paper", heading: Heading = "h3" }: { tone?: string; heading?: "h2" | "h3" }) => (
  <div className={`rounded-card lg:px-8 lg:py-2 lg:max-desk:px-6 ${tone} max-lg:bg-transparent`}>
    <div aria-hidden="true" className={`t-tiny hidden py-5 font-medium text-mute ${columns}`}>
      <span>Group</span>
      <span>Easy pace</span>
      <span>Distance</span>
      <span>Leader</span>
    </div>
    <ul className="grid gap-3 md:max-lg:grid-cols-2 lg:gap-0">
      {groups.map((g, i) => {
        const leader = bySlug(leaders, g.leader)!;
        return (
          <li key={g.slug} data-reveal className={`group relative rounded-card p-6 lg:rounded-none lg:border-t lg:border-line lg:p-0 lg:py-[23.5px] ${tone} lg:bg-transparent ${columns}`}>
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="t-small font-medium text-heather">
                0{i + 1}
              </span>
              <Heading className="font-display text-[32px] leading-[1.2] font-medium tracking-[-0.03em]">{g.name}</Heading>
            </div>
            <div className="mt-6 lg:mt-0">
              <p className="text-[20px] leading-[1.3] font-medium">
                <span className="sr-only">Easy pace </span>
                {paceText(g.seconds)} /km
              </p>
              <div aria-hidden="true" className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-line lg:max-w-60 lg:max-desk:max-w-44">
                <div data-bar className="h-full rounded-full bg-heather" style={{ width: `${g.bar}%` }} />
              </div>
            </div>
            <p className="mt-5 lg:mt-0">
              <span className="text-mute lg:sr-only">Distance: </span>
              {g.distance}
            </p>
            <div className="mt-5 flex items-center gap-3 lg:mt-0">
              <Monogram initials={leader.initials} tone={leader.tone} />
              <Link to={paths.leader(leader.slug)} className="relative z-10 leading-[1.4] font-medium hover:text-heather">
                {leader.name}
              </Link>
            </div>
            <Link to={paths.group(g.slug)} className="t-15 mt-6 flex items-center justify-between gap-2.5 border-t border-line pt-5 leading-[1.4] font-medium whitespace-nowrap after:absolute after:inset-0 lg:mt-0 lg:justify-end lg:border-0 lg:pt-0">
              Join {g.name}
              <ArrowCircle className={`size-10 ${tone === "bg-white" ? "bg-paper" : "bg-white"} group-hover:bg-ink group-hover:text-white`} />
            </Link>
          </li>
        );
      })}
    </ul>
  </div>
);
