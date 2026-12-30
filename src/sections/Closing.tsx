import { Haar } from "../components/Haar";
import { Photo } from "../components/Photo";
import { ButtonLink, Eyebrow } from "../components/ui";

export const Closing = () => (
  <section data-section="11" className="pt-10 pb-18 md:pb-24 lg:pt-20 lg:pb-30">
    <div className="wrap">
      <div data-scale className="on-dark relative flex min-h-[640px] flex-col justify-between overflow-hidden rounded-photo p-6 text-white md:min-h-[580px] md:p-12 lg:h-145 lg:p-16">
        <Photo name="summit" alt="A runner on a grassy summit looks over a misty valley at sunrise" sizes="(min-width: 1366px) 1320px, 100vw" className="lg:!object-center" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-[#1f1a21]/62 via-[#1f1a21]/10 via-60% to-transparent max-lg:via-[#1f1a21]/40 max-lg:to-[#1f1a21]/25" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#1f1a21]/45 to-transparent to-45% lg:right-[35%]" />
        <Haar className="top-[44%] right-0 left-[48%] h-[24%] max-lg:hidden" />
        <Eyebrow dot="bg-ochre" count="09" countClass="text-white/85" className="relative">
          Saturday 07:30 · Holyrood Park
        </Eyebrow>
        <div className="relative flex flex-col gap-8">
          <h2 data-split className="t-cta">
            Your first hill
            <br />
            is on us.
          </h2>
          <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:gap-7">
            <ButtonLink to="/first-run" tone="white">Book my first run</ButtonLink>
            <p className="text-white/85">
              Meet at the gate by St Margaret's Loch.
              <br />
              Look for the heather flag.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
