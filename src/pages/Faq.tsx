import { Accordion } from "../components/Accordion";
import { PageHead } from "../components/PageHead";
import { faqGroups } from "../data/faq";
import { HelpCard } from "../sections/Faq";

export const FaqPage = () => (
  <>
    <PageHead label="Questions" title={"Ask us anything.\nMost people do."} intro="If the answer is not here, ask Ailsa. She has heard stranger." />
    <div className="wrap grid items-start gap-12 pb-18 md:pb-24 lg:grid-cols-[1fr_1.9fr] lg:gap-16 lg:pb-30">
      <div className="under-header flex flex-col gap-8 lg:sticky">
        <nav aria-label="Topics">
          <ul className="flex flex-col">
            {faqGroups.map((g) => (
              <li key={g.id} className="border-t border-line last:border-b">
                <a href={`#${g.id}`} className="flex min-h-13 items-center justify-between gap-4 font-medium transition-colors duration-300 hover:text-heather">
                  {g.title}
                  <span className="t-small font-normal text-mute">{g.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <HelpCard />
      </div>
      <div className="flex flex-col gap-14">
        {faqGroups.map((g, i) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`}>
            <h2 id={`${g.id}-title`} className="t-h3 mb-6">
              {g.title}
            </h2>
            <Accordion items={g.items} openFirst={i === 0} />
          </section>
        ))}
      </div>
    </div>
  </>
);
