import { useId, useState } from "react";
import type { Question } from "../data/faq";
import { MinusIcon, PlusIcon } from "./icons";

/** White question cards, one open at a time. */
export function Accordion({ items, heading: Heading = "h3", openFirst = true }: { items: readonly Question[]; heading?: "h2" | "h3"; openFirst?: boolean }) {
  const id = useId();
  const [open, setOpen] = useState(openFirst ? 0 : -1);
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <li key={item.q} className="rounded-tile bg-white">
            <Heading>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={on}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className={`group flex w-full items-center gap-3 rounded-tile p-5 text-left transition-[padding] duration-500 ease-out-soft md:gap-5 md:px-7 md:py-6 ${on ? "!pb-4" : ""}`}
              >
                <span aria-hidden="true" className="t-small min-w-6.5 shrink-0 font-medium text-heather">
                  ({String(i + 1).padStart(2, "0")})
                </span>
                <span className="grow text-[17px] leading-[1.4] font-medium md:text-[19px]">{item.q}</span>
                <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${on ? "bg-ink text-white" : "bg-paper group-hover:bg-heather-soft"}`}>{on ? <MinusIcon size={16} /> : <PlusIcon size={16} />}</span>
              </button>
            </Heading>
            <div
              id={`${id}-a${i}`}
              role="region"
              aria-labelledby={`${id}-q${i}`}
              inert={!on}
              className={`grid transition-[grid-template-rows,visibility] duration-500 ease-out-soft ${on ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-mute md:px-21">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
