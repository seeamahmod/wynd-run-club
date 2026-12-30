import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Choices, FormResult, TextField } from "../components/Field";
import { Crumbs } from "../components/PageHead";
import type { Billing } from "../components/PlanCards";
import { Button, Checklist, TextLink } from "../components/ui";
import { groups } from "../data/groups";
import { plans, yearly } from "../data/plans";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

const paid = plans.filter((p) => p.monthly > 0);
const empty = { plan: "club", billing: "monthly" as Billing, group: "", name: "", email: "" };
type Values = typeof empty;

export function JoinPage() {
  const [params] = useSearchParams();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors<Values>>({});
  const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  // The link that brought you here may already name a plan. Read after the first render, so the HTML matches.
  useEffect(() => {
    const plan = params.get("plan");
    setValues((v) => ({ ...v, plan: paid.some((p) => p.id === plan) ? plan! : v.plan, billing: params.get("billing") === "yearly" ? "yearly" : v.billing }));
  }, [params]);

  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const plan = paid.find((p) => p.id === values.plan)!;
  const price = values.billing === "yearly" ? `£${yearly(plan.monthly)} a year` : `£${plan.monthly} a month`;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = clean<Values>({ group: need(values.group, "Pick a group. You can change it later."), name: checkName(values.name), email: checkEmail(values.email) });
    setErrors(found);
    if (Object.keys(found).length) focusFirstError(form.current);
    else setSent(true);
  };

  return (
    <div className="wrap grid items-start gap-10 pt-24 pb-18 md:pt-28 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:pt-33 lg:pb-30">
      <div>
        <Crumbs trail={[{ to: "/membership", label: "Membership" }]} />
        <h1 className="t-page mt-4">Join the club</h1>
        <p className="t-lead mt-5 max-w-[520px] text-mute">Five answers and you are in. No payment is taken on this page, or anywhere else.</p>
        <div className="mt-10 rounded-photo bg-white p-6 md:p-10">
          {sent ? (
            <FormResult title={`Welcome, ${values.name.trim().split(" ")[0]}. In theory.`} onReset={() => { setSent(false); setValues(empty); }} resetLabel="Fill it in again">
              <p>
                You chose {plan.name} at {price}, with the {groups.find((g) => g.slug === values.group)?.name} group. In a real club, this is where we would send a welcome email and arrange the payment.
              </p>
            </FormResult>
          ) : (
            <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-7">
              <Choices label="Plan" value={values.plan} onChange={set("plan")} options={paid.map((p) => ({ value: p.id, label: p.name }))} />
              <Choices label="Pay" value={values.billing} onChange={set("billing")} options={[{ value: "monthly", label: "By the month" }, { value: "yearly", label: "By the year, 2 months free" }]} />
              <Choices label="Your group" value={values.group} onChange={set("group")} error={errors.group} options={groups.map((g) => ({ value: g.slug, label: g.name }))} />
              <div className="grid gap-5 md:grid-cols-2">
                <TextField label="Name" autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
                <TextField label="Email" type="email" autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
              </div>
              <Button type="submit" className="self-start">
                Join
              </Button>
              <p className="t-small text-mute">
                Demo form: nothing is sent or stored. Read the <TextLink to="/terms">terms</TextLink> and the <TextLink to="/code-of-conduct">code of conduct</TextLink>.
              </p>
            </form>
          )}
        </div>
      </div>
      <aside aria-label="Your choice" className="on-dark under-header rounded-photo bg-forest p-6 text-white md:p-10 lg:sticky">
        <p className="t-small text-on-forest">Your choice</p>
        <p className="t-h3 mt-2">{plan.name}</p>
        <p aria-live="polite" className="t-stat mt-6">
          {price}
        </p>
        {values.billing === "yearly" && <p className="mt-1 text-on-forest">Instead of £{plan.monthly * 12}</p>}
        <Checklist dark items={plan.features} className="mt-8 border-t border-white/16 pt-8" />
      </aside>
    </div>
  );
}
