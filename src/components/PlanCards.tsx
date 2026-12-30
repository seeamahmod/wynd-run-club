import { useState } from "react";
import { plans, yearly, type Plan } from "../data/plans";
import { ButtonLink, Checklist, Chip, Tabs } from "./ui";

export type Billing = "monthly" | "yearly";

export const BillingSwitch = ({ value, onChange }: { value: Billing; onChange: (value: Billing) => void }) => (
  <Tabs
    label="Pay by month or year"
    value={value}
    onChange={onChange}
    options={[
      { value: "monthly", label: <span className="px-0.5">Monthly</span> },
      {
        value: "yearly",
        label: (
          <>
            <span className="pl-0.5">Yearly</span>
            <Chip tone="heather" size="xs" className="-mr-3">2 months free</Chip>
          </>
        ),
      },
    ]}
  />
);

/** Monthly and yearly prices with the switch above the three plans. */
export function PlanCards({ heading = "h3", children }: { heading?: "h2" | "h3"; children: React.ReactNode }) {
  const [billing, setBilling] = useState<Billing>("monthly");
  return (
    <>
      <div className="flex flex-col items-center gap-5 text-center">
        {children}
        <BillingSwitch value={billing} onChange={setBilling} />
      </div>
      <ul data-stagger className="mt-12 grid gap-4 md:gap-6 lg:mt-16 lg:grid-cols-3">
        {plans.map((plan) => (
          <li key={plan.id} className="flex">
            <PlanCard plan={plan} billing={billing} heading={heading} />
          </li>
        ))}
      </ul>
    </>
  );
}

function PlanCard({ plan, billing, heading: Heading }: { plan: Plan; billing: Billing; heading: "h2" | "h3" }) {
  const dark = plan.id === "club";
  const price = billing === "yearly" ? yearly(plan.monthly) : plan.monthly;
  const quiet = dark ? "text-on-forest" : "text-mute";
  const to = billing === "yearly" && plan.id === "club" ? `${plan.to}&billing=yearly` : plan.to;
  return (
    <article className={`flex w-full flex-col gap-7 rounded-card p-6 md:p-8 lg:min-h-[502px] lg:gap-0 ${dark ? "on-dark bg-forest text-white" : "bg-white"}`}>
      <div className="flex grow flex-col">
        <div className={`flex items-center justify-between ${dark ? "h-7.5" : "h-6.5"}`}>
          <Heading className="text-[18px] leading-[1.4] font-medium">{plan.name}</Heading>
          {plan.tag && <Chip size="xs" className="!bg-ochre !px-3 !py-1.5 !text-ink">{plan.tag}</Chip>}
        </div>
        <p aria-live="polite" className="mt-6 flex items-end gap-2.5">
          <span className="font-display text-[64px] leading-[1.12] font-medium tracking-[-0.04em]">£{price}</span>
          <span className={`text-[15px] leading-[30px] ${quiet}`}>{plan.note ?? (billing === "yearly" ? "per year" : "per month")}</span>
        </p>
        <p className={`mt-6 ${quiet}`}>{plan.line}</p>
        <div aria-hidden="true" className={`mt-6 h-0.5 shrink-0 ${dark ? "bg-white/10" : "bg-line/60"}`} />
        <Checklist items={plan.features} dark={dark} className="mt-6 leading-6" />
      </div>
      <ButtonLink to={to} tone={dark ? "heather" : "outline"} className="w-full !justify-between">
        {plan.action}
      </ButtonLink>
    </article>
  );
}
