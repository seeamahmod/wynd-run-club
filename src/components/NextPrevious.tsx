import { Link } from "react-router-dom";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

type Step = { to: string; name: string };

/** Walk through a collection without going back to its overview. */
export const NextPrevious = ({ previous, next, what }: { previous: Step; next: Step; what: string }) => (
  <nav aria-label={`More ${what}`} className="wrap pb-18 md:pb-24 lg:pb-30">
    <ul className="grid gap-3 sm:grid-cols-2 md:gap-6">
      {[
        { ...previous, label: "Before this", icon: ArrowLeftIcon, side: "" },
        { ...next, label: "After this", icon: ArrowRightIcon, side: "sm:flex-row-reverse sm:text-right" },
      ].map(({ to, name, label, icon: Icon, side }) => (
        <li key={label}>
          <Link to={to} className={`group flex items-center gap-5 rounded-card border border-line p-5 transition-colors duration-300 hover:border-mute md:p-7 ${side}`}>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
              <Icon size={15} strokeWidth={1.8} />
            </span>
            <span className="min-w-0">
              <span className="t-small block text-mute">{label}</span>
              <span className="t-h3 block">{name}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);
