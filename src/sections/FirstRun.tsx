import { WyndPhoto } from "../components/Photo";
import { ButtonLink, SectionHead } from "../components/ui";

const steps = [
  { title: "Pick a run", text: "Choose a day from the list. No sign up, no app, no fee for your first three runs." },
  { title: "Meet at the gate", text: "Look for the heather flag. A leader says hello, learns your name and sorts your group." },
  { title: "Run, then coffee", text: "We wait at every junction and every top. Afterwards it is flat whites at Hula on the corner." },
];

export const FirstRun = () => (
  <section data-section="04" className="section-y">
    <div className="wrap grid items-start gap-12 lg:grid-cols-[5fr_6fr] lg:gap-14 desk:grid-cols-[600px_640px] desk:gap-20">
      <WyndPhoto
        name="coffee"
        alt="Four runners in jackets and hats laugh over takeaway coffee by a stone wall"
        sizes="(min-width: 1024px) 600px, 100vw"
        frame="under-header aspect-4/5 w-full lg:sticky desk:aspect-auto desk:h-190"
      />
      <div className="flex flex-col gap-10 lg:gap-12 lg:pt-6">
        <SectionHead label="Your first run" count="03" title={"Turn up once.\nWe handle the rest."} />
        <ol className="flex flex-col">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal className="flex gap-5 border-t border-line pt-[27px] pb-7 md:gap-8">
              <span aria-hidden="true" className="min-w-12 font-display text-[40px] leading-[1.2] font-medium tracking-[-0.03em] text-heather">
                0{i + 1}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="t-step">{s.title}</h3>
                <p className="text-mute">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-col items-start justify-between gap-6 rounded-card bg-white p-6 sm:flex-row sm:items-center">
          <p className="max-w-[402px]">First three runs are free. Bring water and a layer, we bring the route.</p>
          <ButtonLink to="/runs">See this week</ButtonLink>
        </div>
      </div>
    </div>
  </section>
);
