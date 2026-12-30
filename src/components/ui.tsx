import { Fragment, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import type { Tone as PersonTone } from "../data/leaders";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "./icons";

/* Pill button with a round arrow at its end, as in the design. */
const tones = {
  ink: ["bg-ink text-white", "bg-heather text-white"],
  heather: ["bg-heather text-white hover:bg-heather-deep", "bg-white text-ink"],
  white: ["bg-white text-ink", "bg-ink text-white"],
  outline: ["border border-line text-ink hover:border-mute", "bg-ink text-white"],
} as const;
type Tone = keyof typeof tones;

const shape = "group/btn inline-flex h-13 items-center justify-center gap-4 rounded-full pr-2 pl-6 leading-[1.2] font-semibold whitespace-nowrap transition-colors duration-300";

const Inside = ({ tone, children }: { tone: Tone; children: ReactNode }) => (
  <>
    {children}
    <span className={`grid size-9 shrink-0 place-items-center rounded-full ${tones[tone][1]}`}>
      <ArrowRightIcon size={13} strokeWidth={2} className="transition-transform duration-500 ease-out-soft group-hover/btn:translate-x-0.5" />
    </span>
  </>
);

export const ButtonLink = ({ tone = "ink", className = "", children, ...rest }: Omit<LinkProps, "children"> & { tone?: Tone; children: ReactNode }) => (
  <Link className={`${shape} ${tones[tone][0]} ${className}`} {...rest}>
    <Inside tone={tone}>{children}</Inside>
  </Link>
);

export const Button = ({ tone = "ink", className = "", children, type = "button", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone }) => (
  <button type={type} className={`${shape} ${tones[tone][0]} ${className}`} {...rest}>
    <Inside tone={tone}>{children}</Inside>
  </button>
);

/** Quiet button without an arrow, for "start again" and "back". */
export const PlainButton = ({ className = "", ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type="button" className={`h-12 rounded-full border border-line bg-white px-6 font-semibold transition-colors duration-300 hover:border-mute ${className}`} {...rest} />
);

/** Text link inside pages, underlined so it is easy to find. */
export const TextLink = ({ className = "", ...rest }: LinkProps) => (
  <Link className={`py-1 font-medium underline decoration-heather/50 decoration-1 underline-offset-4 transition-colors duration-300 hover:text-heather ${className}`} {...rest} />
);

export const ArrowCircle = ({ className = "size-10 border border-line", icon = 13 }: { className?: string; icon?: number }) => (
  <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full transition-colors duration-300 ${className}`}>
    <ArrowRightIcon size={icon} strokeWidth={1.9} />
  </span>
);

export const Eyebrow = ({ children, count, dot = "bg-heather", className = "", countClass = "text-mute" }: { children: ReactNode; count?: string; dot?: string; className?: string; countClass?: string }) => (
  <p className={`t-small flex items-center gap-2.5 font-medium ${className}`}>
    <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${dot}`} />
    {children}
    {count && <span className={`font-normal ${countClass}`}>({count})</span>}
  </p>
);

const chips = {
  white: "bg-white text-ink",
  paper: "bg-paper text-ink",
  heather: "bg-heather-soft text-ink",
  line: "border border-line bg-white text-ink",
  glass: "border border-white/32 bg-white/16 text-white",
  shade: "bg-ink/62 text-white",
  sky: "border border-white/32 bg-ink/40 text-white",
};
const chipSizes = { s: "px-3 py-1.5 t-tiny", m: "px-3.5 py-2 t-small", xs: "px-2.5 py-1 t-micro" };

export const Chip = ({ children, tone = "white", size = "s", dot, className = "" }: { children: ReactNode; tone?: keyof typeof chips; size?: keyof typeof chipSizes; dot?: string; className?: string }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap ${chips[tone]} ${chipSizes[size]} ${tone === "line" || tone === "glass" || tone === "sky" ? "-outline-offset-1" : ""} ${className}`}>
    {dot && <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${dot}`} />}
    {children}
  </span>
);

const people: Record<PersonTone, string> = { heather: "bg-heather-soft", moss: "bg-moss-soft", sand: "bg-sand-soft", stone: "bg-line" };

export const Monogram = ({ initials, tone, className = "size-10 text-[12px]" }: { initials: string; tone: PersonTone; className?: string }) => (
  <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full leading-[1.2] font-semibold ${people[tone]} ${className}`}>
    {initials}
  </span>
);

export const Checklist = ({ items, className = "", dark = false }: { items: readonly string[]; className?: string; dark?: boolean }) => (
  <ul className={`t-15 flex flex-col gap-3.5 ${className}`}>
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <span aria-hidden="true" className={`grid size-6 shrink-0 place-items-center rounded-full ${dark ? "bg-forest-soft text-ochre" : "bg-paper text-heather"}`}>
          <CheckIcon size={11} strokeWidth={2} />
        </span>
        {item}
      </li>
    ))}
  </ul>
);

/** Line breaks of a title as real breaks, so they stay when the heading is split into lines. */
export const Lines = ({ text }: { text: string }) =>
  text.split("\n").map((line, i) => (
    <Fragment key={line}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ));

/** Section heading with the small label, and room for a paragraph or control on the right. */
export const SectionHead = ({ label, count, title, children, split = true }: { label: string; count?: string; title: string; children?: ReactNode; split?: boolean }) => (
  <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
    <div className="flex flex-col gap-5">
      <Eyebrow count={count}>{label}</Eyebrow>
      <h2 {...(split ? { "data-split": "" } : {})} className="t-h2">
        <Lines text={title} />
      </h2>
    </div>
    {children}
  </div>
);

/** Says plainly that people, dates, prices or figures here are invented. */
export const ConceptNote = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`t-small flex gap-2.5 text-mute-deep ${className}`}>
    <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full border border-heather" />
    <span>{children}</span>
  </p>
);

const two = (n: number) => String(n).padStart(2, "0");
const round = "grid size-11 place-items-center rounded-full transition-colors duration-300 disabled:cursor-default";
/* The direction you can go is dark, as in the design; an arrow with nowhere to go is white. */
const side = (off: boolean) => (off ? "bg-white text-ink" : "bg-ink text-white hover:bg-heather");

type PagerProps = { now: number; count: number; start: boolean; end: boolean; onMove: (step: 1 | -1) => void; what: string; className?: string };

export const Pager = ({ now, count, start, end, onMove, what, className = "" }: PagerProps) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <p aria-live="polite" className="t-small font-medium text-mute tabular-nums">
      <span className="sr-only">{what} </span>
      {two(now)} / {two(count)}
    </p>
    <button type="button" aria-label={`Previous ${what.toLowerCase()}`} disabled={start} onClick={() => onMove(-1)} className={`${round} ${side(start)}`}>
      <ArrowLeftIcon size={15} strokeWidth={1.8} />
    </button>
    <button type="button" aria-label={`Next ${what.toLowerCase()}`} disabled={end} onClick={() => onMove(1)} className={`${round} ${side(end)}`}>
      <ArrowRightIcon size={15} strokeWidth={1.8} />
    </button>
  </div>
);

/** One choice from a short list, drawn as the white pill bar of the design. */
export const Tabs = <T extends string>({ label, options, value, onChange, className = "" }: { label: string; options: readonly { value: T; label: ReactNode }[]; value: T; onChange: (value: T) => void; className?: string }) => (
  <div role="group" aria-label={label} className={`inline-flex gap-0.5 rounded-full bg-white p-1 ${className}`}>
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        aria-pressed={value === o.value}
        onClick={() => onChange(o.value)}
        className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-[18px] text-[14px] leading-[1.3] font-medium whitespace-nowrap transition-colors duration-300 max-md:min-h-11 max-[380px]:px-3.5 ${value === o.value ? "bg-ink text-white" : "text-ink hover:bg-paper"}`}
      >
        {o.label}
      </button>
    ))}
  </div>
);
