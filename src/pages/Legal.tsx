import { PageHead } from "../components/PageHead";
import type { LegalPage as Legal } from "../data/legal";

export const LegalPage = ({ page }: { page: Legal }) => (
  <>
    <PageHead label="The small print" title={page.title} intro={page.intro} />
    <div className="wrap pb-18 md:pb-24 lg:pb-30">
      {page.sections.map((s) => (
        <section key={s.title} className="grid gap-3 border-t border-line py-8 lg:grid-cols-[440px_1fr] lg:gap-20 lg:py-10">
          <h2 className="t-h3">{s.title}</h2>
          <div className="flex max-w-[680px] flex-col gap-4">
            {s.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  </>
);
