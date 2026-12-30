import { RaceList } from "../components/RaceList";
import { SectionHead, TextLink } from "../components/ui";
import { races } from "../data/races";

export const RaceCalendar = () => (
  <section data-section="09" className="section-y bg-white">
    <div className="wrap flex flex-col gap-12 lg:gap-16">
      <SectionHead label="Race calendar" count="07" title={"Races we are\ntraining for."}>
        <p className="max-w-90 text-mute">
          Each race has a free eight week build inside the club. <TextLink to="/races">Pick one</TextLink>, we sort the plan.
        </p>
      </SectionHead>
      <RaceList items={races.slice(0, 4)} />
    </div>
  </section>
);
