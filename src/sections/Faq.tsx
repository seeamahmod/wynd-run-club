import { Link } from "react-router-dom";
import { Accordion } from "../components/Accordion";
import { Monogram, SectionHead } from "../components/ui";
import { firstQuestions } from "../data/faq";
import { email } from "../data/nav";

export const HelpCard = () => (
  <div className="flex flex-col gap-5 rounded-card bg-heather-soft p-6 md:p-7">
    <div className="flex items-center gap-3.5">
      <Monogram initials="AG" tone="heather" className="size-12 !bg-white text-[15px]" />
      <p className="flex flex-col gap-0.5 leading-[1.4]">
        <Link to="/leaders/ailsa-grant" className="font-medium hover:text-heather-deep">Ailsa Grant</Link>
        <span className="t-small text-mute-deep">Club captain, replies within a day</span>
      </p>
    </div>
    <Link to="/contact" className="font-display text-[clamp(1.5rem,1.25rem+1vw,1.75rem)] leading-[1.2] font-medium tracking-[-0.03em] transition-colors duration-300 hover:text-heather-deep">
      {email}
    </Link>
  </div>
);

export const Faq = () => (
  <section data-section="10" className="pt-18 pb-14 md:pt-24 lg:pt-30 lg:pb-20">
    <div className="wrap grid items-start gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-12 desk:grid-cols-[440px_800px] desk:gap-20">
      <div className="under-header flex flex-col gap-10 lg:sticky">
        <SectionHead label="Questions" count="08" title={"Questions before\nyour first run."} />
        <HelpCard />
      </div>
      <Accordion items={firstQuestions} />
    </div>
  </section>
);
