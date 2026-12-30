import { PageHead } from "../components/PageHead";
import { ConceptNote, TextLink } from "../components/ui";
import { conduct } from "../data/safety";

export const ConductPage = () => (
  <>
    <PageHead label="Code of conduct" title={"Eight rules.\nMostly manners."} intro="Everyone who runs with us agrees to these, leaders first. They take three minutes to read." />
    <section aria-label="The rules" className="wrap pb-18 md:pb-24 lg:pb-30">
      <ol className="grid gap-x-16 lg:grid-cols-2">
        {conduct.map((c, i) => (
          <li key={c.title} data-reveal className="flex gap-5 border-t border-line py-8 md:gap-8">
            <span aria-hidden="true" className="min-w-12 font-display text-[40px] leading-[1.1] font-medium tracking-[-0.03em] text-heather">
              0{i + 1}
            </span>
            <div>
              <h2 className="t-step">{c.title}</h2>
              <p className="mt-2 text-mute">{c.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-10 rounded-photo bg-heather-soft p-6 md:p-12">
        <p className="t-statement max-w-[900px]">If you only remember one: we wait at the top.</p>
        <p className="mt-6">
          Something on your mind? <TextLink to="/contact?topic=conduct">Write to Ailsa</TextLink>, or tell any of the <TextLink to="/leaders">leaders</TextLink>.
        </p>
      </div>
      <ConceptNote className="mt-8">A sample code for a made up club. If you are in danger, call 999.</ConceptNote>
    </section>
  </>
);
