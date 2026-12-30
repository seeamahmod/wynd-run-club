import { PageHead } from "../components/PageHead";
import { PaceTable } from "../components/PaceTable";
import { ButtonLink, ConceptNote, TextLink } from "../components/ui";
import { groups, paceText, timeFor } from "../data/groups";

const distances = [
  { name: "1 mile", km: 1.609 },
  { name: "5 km", km: 5 },
  { name: "10 km", km: 10 },
  { name: "Half marathon", km: 21.0975 },
];

export const PaceGroupsPage = () => (
  <>
    <PageHead label="Pace groups" title={"Four speeds.\nOne summit."} intro="Pick the group where you can still talk. If you cannot decide, answer four questions and we will decide for you.">
      <ButtonLink to="/pace-groups/quiz">Take the pace quiz</ButtonLink>
    </PageHead>
    <section aria-label="The four groups" className="wrap pb-18 md:pb-24 lg:pb-30">
      <PaceTable tone="bg-white" heading="h2" />
    </section>

    <section aria-labelledby="times" className="bg-white py-18 md:py-24 lg:py-30">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          <h2 id="times" className="t-h2">
            What the pace adds up to
          </h2>
          <p className="max-w-[420px] text-mute">These are easy times on flat ground, not race times. On a race day most people go a good deal quicker. On Arthur's Seat nobody goes this quick at all.</p>
          <p className="max-w-[420px] text-mute">
            Why slow is right: <TextLink to="/journal/find-your-easy-pace" className="text-ink">your easy pace is slower than you think</TextLink>.
          </p>
        </div>
        <table className="w-full self-start text-left tabular-nums max-md:text-[14px]">
          <caption className="sr-only">Time for four distances at the easy pace of each group</caption>
          <thead>
            <tr className="t-small text-mute">
              <th scope="col" className="pb-4 font-medium">Distance</th>
              {groups.map((g) => (
                <th key={g.slug} scope="col" className="pb-4 font-medium">
                  <span className="block text-ink">{g.name}</span>
                  <span className="max-sm:hidden">{paceText(g.seconds)} /km</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {distances.map((d) => (
              <tr key={d.name} className="border-t border-line">
                <th scope="row" className="py-4 pr-2 font-medium md:py-5">{d.name}</th>
                {groups.map((g) => (
                  <td key={g.slug} className="py-4 pr-2 md:py-5 md:text-[18px]">
                    {timeFor(d.km, g.seconds)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="move" className="section-y">
      <div className="wrap grid gap-8 lg:grid-cols-2 lg:gap-16">
        <h2 id="move" className="t-h2">
          Moving up, and moving back
        </h2>
        <div className="flex max-w-[560px] flex-col gap-5 text-mute">
          <p>When the chat gets easy for a few weeks in a row, try the next group for one run. If it is fun, stay. If it is not, come back. Your old group will have kept your place and probably your nickname.</p>
          <p>Bad week, new baby, sore calf? Drop down a group. That is not going backwards. That is why there are four.</p>
          <ConceptNote>Groups, leaders and paces belong to a made up club and are here as an example.</ConceptNote>
        </div>
      </div>
    </section>
  </>
);
