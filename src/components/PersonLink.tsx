import { Link } from "react-router-dom";
import { leaders } from "../data/leaders";
import { bySlug, paths } from "../data/types";
import { Photo } from "./Photo";

/** Small portrait with name and role, linked to the leader's page. */
export function PersonLink({ slug, lead, className = "" }: { slug: string; lead?: string; className?: string }) {
  const person = bySlug(leaders, slug)!;
  return (
    <Link to={paths.leader(slug)} className={`group flex items-center gap-4 ${className}`}>
      <span className="relative size-16 shrink-0 overflow-hidden rounded-full">
        <Photo name={person.photo} alt="" sizes="64px" />
      </span>
      <span className="leading-[1.4]">
        {lead && <span className="t-small block text-mute">{lead}</span>}
        <span className="block font-medium transition-colors duration-300 group-hover:text-heather">{person.name}</span>
        <span className="t-small block text-mute">{person.role}</span>
      </span>
    </Link>
  );
}
