import { Link } from "react-router-dom";
import { Haar } from "../components/Haar";
import { HillLine } from "../components/HillLine";
import { Photo } from "../components/Photo";
import { ButtonLink, Chip, Eyebrow, Monogram } from "../components/ui";
import { leaders } from "../data/leaders";

const scale = [
  { text: "0 km" },
  { text: "2 km", wide: true },
  { text: "4 km", wide: true },
  { text: "Peak 251 m", peak: true },
  { text: "6 km", wide: true },
  { text: "8.4 km" },
];

export const Hero = () => (
  <section data-section="01" className="pt-24 pb-10 md:pt-28 lg:pt-33 lg:pb-20">
    <div className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Eyebrow>Edinburgh hill running club, since 2017</Eyebrow>
        <Link to="/runs/saturday-hills" className="rounded-full transition-shadow duration-300 hover:shadow-[0_0_0_1px_var(--color-line)]">
          <Chip size="m" dot="bg-ochre" className="max-[380px]:px-3 max-[380px]:text-[13px]">
            Next run: Saturday 07:30, Holyrood Park
          </Chip>
        </Link>
      </div>

      <div className="mt-10 flex flex-col justify-between gap-8 lg:mt-14 lg:flex-row lg:items-end lg:gap-16">
        <h1 className="t-hero lg:shrink-0">
          Up the hill,
          <br />
          <span className="text-heather">home for coffee.</span>
        </h1>
        <div className="flex max-w-[520px] flex-col items-start gap-6 lg:w-90">
          <p className="text-[18px] leading-[1.4] font-medium">Edinburgh hill running club for every pace</p>
          <p className="text-mute">Free group runs on Arthur's Seat, the Water of Leith and the Pentlands. Four pace groups and one rule: we wait at the top.</p>
          <ButtonLink to="/first-run">Find your first run</ButtonLink>
        </div>
      </div>

      <div data-scale className="relative mt-10 flex min-h-[620px] flex-col justify-between overflow-hidden rounded-photo md:min-h-[600px] lg:mt-14 lg:h-160">
        <Photo name="hero" alt="Six runners climb the side of Arthur's Seat at sunrise, with the spires of Edinburgh in the mist below" sizes="(min-width: 1366px) 1320px, 100vw" priority at="12% 50%" className="lg:!object-center" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-shade/5 to-shade/50" />
        <div aria-hidden="true" className="absolute top-0 left-0 h-60 w-full max-w-[860px] bg-[radial-gradient(farthest-side_at_22%_0%,rgb(31_26_33/0.34),rgb(31_26_33/0.2)_45%,transparent)]" />
        <Haar className="inset-x-0 top-[49%] h-[19%]" />

        <div className="relative flex flex-col gap-4 p-4 md:flex-row md:items-start md:justify-between md:p-8">
          <ul className="flex flex-wrap gap-2">
            {["Arthur's Seat", "8.4 km", "251 m climb", "All paces"].map((t) => (
              <li key={t} className="flex">
                <Chip tone="sky" size="m">{t}</Chip>
              </li>
            ))}
          </ul>
          <Link data-parallax to="/runs/saturday-hills" className="flex w-full max-w-75 flex-col gap-3.5 rounded-tile bg-white p-5 max-md:order-first md:w-75 md:shrink-0">
            <span className="flex items-center justify-between">
              <span className="t-tiny font-medium text-mute">This Saturday</span>
              <Chip tone="heather" size="xs">Free</Chip>
            </span>
            <span className="t-h4">Saturday Hills</span>
            <span className="t-small text-mute">07:30 · Dunsapie Loch car park</span>
            <span className="flex items-center gap-3">
              <span className="flex -space-x-2">
                {leaders.slice(0, 4).map((l) => (
                  <Monogram key={l.slug} initials={l.initials} tone={l.tone} className="size-8 border-2 border-white text-[11px]" />
                ))}
              </span>
              <span className="t-small font-medium">34 runners going</span>
            </span>
          </Link>
        </div>

        <div className="relative px-4 pb-5 md:px-8 md:pb-8">
          <HillLine />
          <ul aria-label="Distance along the run" className="t-tiny mt-2 flex justify-between font-medium text-white/85">
            {scale.map((s) => (
              <li key={s.text} className={`${s.wide ? "max-md:hidden" : ""} ${s.peak ? "text-white" : ""}`}>
                {s.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);
