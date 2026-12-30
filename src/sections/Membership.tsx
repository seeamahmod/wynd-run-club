import { PlanCards } from "../components/PlanCards";
import { Eyebrow } from "../components/ui";

export const Membership = () => (
  <section data-section="08" className="section-y">
    <div className="wrap">
      <PlanCards>
        <Eyebrow count="06">Membership</Eyebrow>
        <h2 data-split className="t-h2">
          Run free.
          <br />
          Join when it sticks.
        </h2>
      </PlanCards>
    </div>
  </section>
);
