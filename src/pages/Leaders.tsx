import { Link } from "react-router-dom";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { ConceptNote } from "../components/ui";
import { leaders } from "../data/leaders";
import { paths } from "../data/types";

export const LeadersPage = () => (
  <>
    <PageHead label="Leaders" title={"The people\nwho wait."} intro="Eight volunteers with whistles, spare gloves and strong views on breakfast. One of them will know your name by the second hill." />
    <section aria-label="All leaders" className="wrap pb-18 md:pb-24 lg:pb-30">
      <ul data-stagger className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4 lg:gap-y-14">
        {leaders.map((l) => (
          <li key={l.slug} className="group relative">
            <div className="relative aspect-4/5 overflow-hidden rounded-card bg-heather-soft">
              <Photo name={l.photo} alt={l.alt} sizes="(min-width: 1024px) 320px, 45vw" className="origin-top transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.03]" />
            </div>
            <h2 className="mt-4 text-[19px] leading-[1.25] font-medium md:text-[22px]">
              <Link to={paths.leader(l.slug)} className="transition-colors duration-300 after:absolute after:inset-0 after:rounded-card group-hover:text-heather">
                {l.name}
              </Link>
            </h2>
            <p className="t-small mt-1.5 text-mute">{l.role}</p>
          </li>
        ))}
      </ul>
      <ConceptNote className="mt-14 max-w-[720px]">Made up people with stock portraits. Any likeness to a runner you know from Holyrood Park is a coincidence.</ConceptNote>
    </section>
  </>
);
