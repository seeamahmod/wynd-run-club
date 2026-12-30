import { Link } from "react-router-dom";
import { routes } from "../data/routes";
import { paths } from "../data/types";

/* The six names of the design first, then the two other routes. */
const order = ["arthurs-seat", "calton-hill", "water-of-leith", "blackford-hill", "pentland-hills", "corstorphine-hill", "union-canal", "portobello"];
const names = order.map((slug) => routes.find((r) => r.slug === slug)!);

const Names = ({ copy = false }: { copy?: boolean }) => (
  <ul aria-hidden={copy || undefined} className={`flex shrink-0 items-center ${copy ? "motion-reduce:hidden" : ""}`}>
    {names.map((r, i) => (
      <li key={r.slug} className="flex items-center">
        <Link to={paths.route(r.slug)} tabIndex={copy ? -1 : undefined} className={`t-marquee whitespace-nowrap transition-opacity duration-300 hover:opacity-70 ${i % 2 ? "text-heather" : ""}`}>
          {r.name}
        </Link>
        <span aria-hidden="true" className="mx-6 size-3 rounded-full bg-ochre md:mx-10" />
      </li>
    ))}
  </ul>
);

export const RouteMarquee = () => (
  <section data-section="06" aria-label="Our routes" className="marquee overflow-hidden bg-heather-soft py-14 motion-reduce:overflow-x-auto lg:py-20">
    <div className="pl-5 md:pl-8 lg:pl-15">
      <div className="marquee-track flex w-max">
        <Names />
        <Names copy />
        <Names copy />
      </div>
    </div>
  </section>
);
