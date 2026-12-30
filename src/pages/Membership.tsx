import { Accordion } from "../components/Accordion";
import { CheckIcon } from "../components/icons";
import { PlanCards } from "../components/PlanCards";
import { ButtonLink, ConceptNote, Eyebrow } from "../components/ui";
import { faqGroups } from "../data/faq";
import { comparison, plans } from "../data/plans";

const Value = ({ value }: { value: string | boolean }) =>
  value === true ? (
    <>
      <CheckIcon size={15} strokeWidth={2} className="text-heather" />
      <span className="sr-only">Yes</span>
    </>
  ) : value === false ? (
    <span className="text-mute">
      <span aria-hidden="true">–</span>
      <span className="sr-only">No</span>
    </span>
  ) : (
    <>{value}</>
  );

export const MembershipPage = () => (
  <>
    <section aria-label="Plans" className="wrap pt-28 pb-18 md:pt-32 md:pb-24 lg:pt-39 lg:pb-30">
      <PlanCards heading="h2">
        <Eyebrow>Membership</Eyebrow>
        <h1 className="t-page">Pay after you like it.</h1>
        <p className="t-lead mb-3 max-w-[520px] text-mute">Come three times for nothing. If you are still smiling at the third coffee, join. A year costs ten months.</p>
      </PlanCards>
    </section>

    <section aria-labelledby="compare" className="bg-white py-18 md:py-24 lg:py-30">
      <div className="wrap">
        <h2 id="compare" className="t-h2">
          Side by side
        </h2>
        <table className="mt-10 block w-full text-left md:table lg:mt-14">
          <caption className="sr-only">What each plan includes</caption>
          <thead className="block md:table-header-group">
            <tr className="sticky top-0 grid grid-cols-3 bg-white py-3 md:static md:table-row">
              <td className="hidden md:table-cell" />
              {plans.map((p) => (
                <th key={p.id} scope="col" className="pr-3 pb-1 text-[15px] leading-tight font-medium md:w-[21%] md:pb-5 md:text-[18px]">
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {comparison.map((row) => (
              <tr key={row.what} className="grid grid-cols-3 border-t border-line py-4 md:table-row md:py-0">
                <th scope="row" className="col-span-3 pb-2 font-medium md:py-5 md:pr-6 md:pb-5">
                  {row.what}
                </th>
                {row.values.map((v, i) => (
                  <td key={plans[i].id} className="t-15 pr-3 md:py-5">
                    <Value value={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink to="/membership/join?plan=club">Join the club</ButtonLink>
          <ButtonLink to="/first-run" tone="outline">
            Try a free run first
          </ButtonLink>
        </div>
        <ConceptNote className="mt-8 max-w-[720px]">Sample prices for a concept website. There is nothing to pay here and no way to pay it.</ConceptNote>
      </div>
    </section>

    <section aria-labelledby="money" className="section-y">
      <div className="wrap grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-20">
        <h2 id="money" className="t-h2">
          Money, answered plainly
        </h2>
        <Accordion items={faqGroups.find((g) => g.id === "membership")!.items} />
      </div>
    </section>
  </>
);
