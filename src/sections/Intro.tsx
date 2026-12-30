import { Eyebrow } from "../components/ui";

const stats = [
  { value: "412", text: "members, from first 5K to fell racers" },
  { value: "6", text: "group runs every week, free for first timers" },
  { value: "1,820 m", text: "climbed together in an average month" },
  { value: "4.9", text: "average rating from 312 member reviews" },
];

export const Intro = () => (
  <section data-section="02" className="section-y">
    <div className="wrap flex flex-col gap-14 lg:gap-20">
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[1fr_880px] lg:max-desk:grid-cols-[1fr_3fr]">
        <Eyebrow count="01" className="self-start">The club</Eyebrow>
        <h2 data-split className="t-statement">
          We are 412 runners who think the best part of Edinburgh is the bit you have to climb. <span className="text-mute">Fast or slow, everyone finishes together.</span>
        </h2>
      </div>
      <dl data-stagger className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.text} className="flex flex-col border-t border-line pt-[23px]">
            <span aria-hidden="true" className="t-small font-medium text-heather">
              0{i + 1}
            </span>
            <dt className="t-15 order-last mt-3 text-mute">{s.text}</dt>
            <dd data-count className="t-stat mt-3">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
