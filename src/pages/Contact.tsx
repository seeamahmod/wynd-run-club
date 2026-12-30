import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { FormResult, SelectField, TextArea, TextField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, ConceptNote, TextLink } from "../components/ui";
import { email, phone } from "../data/nav";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

const topics = [
  { value: "first", label: "My first run" },
  { value: "coaching", label: "Coaching and plans" },
  { value: "race", label: "A race" },
  { value: "conduct", label: "Something felt wrong" },
  { value: "other", label: "Something else" },
];
const empty = { topic: "", name: "", email: "", message: "" };
type Values = typeof empty;

const channels = [
  { name: "Instagram", text: "Hills, dogs, faces at the top. Someone always blinks." },
  { name: "Strava", text: "The club page, where Granite pretends not to compare." },
  { name: "YouTube", text: "Route films with very little talking and a lot of wind." },
];

export function ContactPage() {
  return (
    <>
      <PageHead label="Contact" title={"Say hello.\nWe write back."} intro="Ailsa answers most messages herself, usually within a day and usually from a bus." />
      <div className="wrap grid items-start gap-10 pb-18 md:pb-24 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:pb-30">
        <MessageForm />
        <div className="flex flex-col gap-10">
          <section aria-labelledby="direct">
            <h2 id="direct" className="t-small text-mute">
              Or directly
            </h2>
            <p className="mt-3 font-display text-[clamp(1.5rem,1.2rem+1.2vw,2rem)] leading-[1.3] font-medium tracking-[-0.03em]">
              {email}
              <br />
              {phone}
            </p>
            <ConceptNote className="mt-4">Sample details. They reach nobody, so they are not links.</ConceptNote>
          </section>
          <section id="find-us" aria-labelledby="find-title" className="overflow-hidden rounded-photo bg-white">
            <div className="relative aspect-16/9">
              <Photo name="hero" alt="Runners on Arthur's Seat above a misty Edinburgh" sizes="(min-width: 1024px) 520px, 100vw" />
            </div>
            <div className="flex flex-col gap-3 p-6 md:p-8">
              <h2 id="find-title" className="t-h3">
                Find us
              </h2>
              <p>
                <strong className="font-medium">Saturdays, 07:10 for 07:30.</strong> The gate by St Margaret's Loch, Holyrood Park, Edinburgh EH8. Look for the heather flag.
              </p>
              <p className="text-mute">It is about 25 minutes on foot from Waverley station, past the palace. Park roads can be closed to cars, so walking, cycling or the bus is easier.</p>
              <TextLink to="/runs/saturday-hills" className="self-start">
                More about Saturday Hills
              </TextLink>
            </div>
          </section>
        </div>
      </div>
      <section id="follow" aria-labelledby="follow-title" className="bg-white py-18 md:py-24 lg:py-30">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 id="follow-title" className="t-h2">
              Follow along
            </h2>
            <p className="mt-5 max-w-[380px] text-mute">A made up club has no accounts, so there is nothing to click here. This is what you would find.</p>
          </div>
          <dl className="border-b border-line">
            {channels.map((c) => (
              <div key={c.name} className="grid gap-1 border-t border-line py-6 sm:grid-cols-[180px_1fr]">
                <dt className="t-step">{c.name}</dt>
                <dd className="text-mute">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

function MessageForm() {
  const [params] = useSearchParams();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors<Values>>({});
  const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const topic = params.get("topic");
    if (topics.some((t) => t.value === topic)) setValues((v) => ({ ...v, topic: topic! }));
  }, [params]);

  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = clean<Values>({
      topic: need(values.topic, "Pick a topic, roughly is fine."),
      name: checkName(values.name),
      email: checkEmail(values.email),
      message: need(values.message, "Write a line or two."),
    });
    setErrors(found);
    if (Object.keys(found).length) focusFirstError(form.current);
    else setSent(true);
  };

  return (
    <section aria-label="Send a message" className="rounded-photo bg-white p-6 md:p-10">
      {sent ? (
        <FormResult title={`Thank you, ${values.name.trim().split(" ")[0]}`} onReset={() => { setSent(false); setValues(empty); }} resetLabel="Write another one">
          <p>Your message about "{topics.find((t) => t.value === values.topic)?.label.toLowerCase()}" looks good. In a real club Ailsa would now be reading it on the top deck of a bus.</p>
        </FormResult>
      ) : (
        <form ref={form} noValidate onSubmit={submit} className="flex flex-col gap-5">
          <SelectField label="What is it about?" placeholder="Choose a topic" value={values.topic} onChange={set("topic")} error={errors.topic} options={topics} />
          <div className="grid gap-5 md:grid-cols-2">
            <TextField label="Name" autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
            <TextField label="Email" type="email" autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
          </div>
          <TextArea label="Message" value={values.message} onChange={set("message")} error={errors.message} maxLength={1200} />
          <Button type="submit" className="self-start">
            Send it
          </Button>
          <p className="t-small text-mute">Demo form: nothing is sent or stored.</p>
        </form>
      )}
    </section>
  );
}
