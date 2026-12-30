import { PaceTable } from "../components/PaceTable";
import { ButtonLink, SectionHead } from "../components/ui";

export const PaceGroups = () => (
  <section data-section="05" className="section-y bg-white">
    <div className="wrap flex flex-col gap-12 lg:gap-16">
      <SectionHead label="Pace groups" count="04" title={"Find the group that\nfeels like a chat."}>
        <div className="flex max-w-90 flex-col items-start gap-6">
          <p className="text-mute">Four groups, one leader each. Start slow and move up when the chat gets easy.</p>
          <ButtonLink to="/pace-groups/quiz">Take the pace quiz</ButtonLink>
        </div>
      </SectionHead>
      <PaceTable />
    </div>
  </section>
);
