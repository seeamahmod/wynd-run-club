import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Choices, FormResult, SelectField, TextField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, TextLink } from "../components/ui";
import { groups } from "../data/groups";
import { runs } from "../data/runs";
import { bySlug, paths } from "../data/types";
import { nextDates } from "../lib/dates";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

const empty = { run: "saturday-hills", date: "", group: "", experience: "", name: "", email: "" };
type Values = typeof empty;

const experience = [
  { value: "new", label: "New to running" },
  { value: "road", label: "I run, but not on hills" },
  { value: "hills", label: "I know hills" },
  { value: "back", label: "Coming back after a break" },
];
const notes: Record<string, string> = {
  new: "Tell the leader it is your first time. You will get the good company at the back.",
  road: "Shorter steps than usual on the climbs, and nobody minds if you walk.",
  hills: "Lovely. You may be asked to help carry the biscuits.",
  back: "Start gently, and only if your physio or GP is happy with you running.",
};

export function FirstRunPage() {
  const [params] = useSearchParams();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors<Values>>({});
  const [sent, setSent] = useState(false);
  const [ready, setReady] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  // The run in the link and today's date are only known in the browser.
  useEffect(() => {
    const wanted = bySlug(runs, params.get("run") ?? undefined);
    if (wanted) setValues((v) => ({ ...v, run: wanted.slug, date: "", group: wanted.groups.includes(v.group) ? v.group : "" }));
    setReady(true);
  }, [params]);

  const run = bySlug(runs, values.run)!;
  const dates = useMemo(() => (ready ? nextDates(run) : []), [ready, run]);

  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => {
      const next = { ...v, [key]: value };
      if (key !== "run") return next;
      const groupFits = bySlug(runs, value)!.groups.includes(v.group);
      return { ...next, date: "", group: groupFits ? v.group : "" };
    });
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = clean<Values>({
      date: need(values.date, "Pick a date."),
      group: need(values.group, "Pick a group, or choose Not sure."),
      experience: need(values.experience, "Tell us roughly, it helps the leader."),
      name: checkName(values.name),
      email: checkEmail(values.email),
    });
    setErrors(found);
    if (Object.keys(found).length) focusFirstError(form.current);
    else setSent(true);
  };

  const group = bySlug(groups, values.group);

  return (
    <>
      <PageHead label="Your first run" title={"Turn up once.\nSee how it feels."} intro="You do not have to book, you can just come. But if you tell us, someone will be looking out for you." />
      <div className="wrap grid items-start gap-10 pb-18 md:pb-24 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:pb-30">
        <section aria-label="Book your first run" className="rounded-photo bg-white p-6 md:p-10">
          {sent ? (
            <FormResult title={`See you there, ${values.name.trim().split(" ")[0]}`} onReset={() => { setSent(false); setValues(empty); }} resetLabel="Choose another run">
              <p className="font-medium text-ink">
                {run.name}, {dates.find((d) => d.value === values.date)?.label}, {run.time}
              </p>
              <p>{run.meet}</p>
              <p>
                {group ? `Ask for the ${group.name} group.` : "We will find you a group on the day."} {notes[values.experience]}
              </p>
            </FormResult>
          ) : (
            <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-7">
              <div className="grid gap-5 md:grid-cols-2">
                <SelectField label="Run" value={values.run} onChange={set("run")} options={runs.map((r) => ({ value: r.slug, label: `${r.name}, ${r.when}` }))} hint={`${run.chips.join(" · ")}`} />
                <SelectField label="Date" value={values.date} onChange={set("date")} error={errors.date} placeholder="Choose a date" options={dates} hint={run.rhythmText} />
              </div>
              <Choices
                label="Group"
                value={values.group}
                onChange={set("group")}
                error={errors.group}
                options={[...groups.filter((g) => run.groups.includes(g.slug)).map((g) => ({ value: g.slug, label: g.name })), { value: "unsure", label: "Not sure" }]}
              />
              <Choices label="Where are you starting from?" value={values.experience} onChange={set("experience")} error={errors.experience} options={experience} />
              <div className="grid gap-5 md:grid-cols-2">
                <TextField label="Name" autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
                <TextField label="Email" type="email" autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
              </div>
              <Button type="submit" className="self-start">
                Save my place
              </Button>
              <p className="t-small text-mute">Demo form: nothing is sent or stored. The runs are samples, so please do not travel for one.</p>
            </form>
          )}
        </section>
        <aside aria-label="Good to know" className="under-header overflow-hidden rounded-photo bg-heather-soft lg:sticky">
          <div className="relative aspect-4/3">
            <Photo name="coffee" alt="Four runners share a joke over coffee after a run" sizes="(min-width: 1024px) 660px, 100vw" at="50% 45%" />
          </div>
          <div className="flex flex-col gap-4 p-6 md:p-8">
            <h2 className="t-h3">Three things people ask</h2>
            <p>
              <strong className="font-medium">Will I be last?</strong> No. The back runner is last. It is a job, and they like it.
            </p>
            <p>
              <strong className="font-medium">What do I bring?</strong> Water, a light layer and shoes you trust. There is <TextLink to="/safety#kit">a list for the hills</TextLink>.
            </p>
            <p>
              <strong className="font-medium">Which group?</strong> The one where you can talk. The <TextLink to="/pace-groups/quiz">pace quiz</TextLink> takes a minute. All runs are on <TextLink to={paths.run(run.slug)}>their own page</TextLink>.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
