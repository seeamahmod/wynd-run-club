import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Checklist, ConceptNote, TextLink } from "../components/ui";
import { calls, checks, emergency, kitLists } from "../data/safety";

const dots = { leaf: "bg-leaf", ochre: "bg-ochre", heather: "bg-heather" };

export const SafetyPage = () => (
  <>
    <PageHead label="Hill safety and weather" title={"We would rather\nbe bored."} intro="Small hills can still ruin a day. This is how we decide, what we carry and what to do when a plan stops working." />
    <div className="wrap">
      <div className="relative aspect-4/3 overflow-hidden rounded-photo sm:aspect-16/9 lg:aspect-[2.2]">
        <Photo name="post-moor" alt="A pale path crosses purple heather towards hills under heavy cloud" sizes="(min-width: 1366px) 1320px, 100vw" priority at="50% 70%" />
      </div>
    </div>

    <section aria-labelledby="decide" className="wrap grid gap-10 py-18 md:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-30">
      <h2 id="decide" className="t-h2">
        How we decide
      </h2>
      <div>
        <ol className="border-b border-line">
          {checks.map((c) => (
            <li key={c.title} className="border-t border-line py-6">
              <h3 className="t-step">{c.title}</h3>
              <p className="mt-2 text-mute">{c.text}</p>
            </li>
          ))}
        </ol>
        <dl className="mt-10 overflow-hidden rounded-card bg-white">
          {calls.map((c) => (
            <div key={c.wind} className="grid gap-1 border-line px-6 py-4 not-first:border-t sm:grid-cols-2 sm:gap-6">
              <dt className="font-medium">{c.wind}</dt>
              <dd className="flex items-baseline gap-3 text-mute">
                <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${dots[c.tone]}`} />
                {c.what}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section id="kit" aria-labelledby="kit-title" className="bg-white py-18 md:py-24 lg:py-30">
      <div className="wrap">
        <h2 id="kit-title" className="t-h2">
          What to carry
        </h2>
        <ul className="mt-10 grid gap-4 md:gap-6 lg:mt-14 lg:grid-cols-3">
          {kitLists.map((k) => (
            <li key={k.title} className="rounded-card bg-paper p-6 md:p-8">
              <h3 className="t-h3">{k.title}</h3>
              <p className="t-15 mt-1 text-mute">{k.for}</p>
              <Checklist items={k.items} className="mt-6 [&_li>span]:bg-white" />
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby="wrong" className="on-dark bg-forest py-18 text-white md:py-24 lg:py-30">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          <h2 id="wrong" className="t-h2">
            If it goes wrong
          </h2>
          <p className="max-w-[400px] text-on-forest">Read this once now, so you do not have to read it for the first time in the wind.</p>
        </div>
        <ol className="flex flex-col">
          {emergency.map((e, i) => (
            <li key={e} className="flex gap-6 border-t border-white/16 py-6">
              <span aria-hidden="true" className="font-display text-[28px] leading-[1.1] font-medium text-ochre">
                {i + 1}
              </span>
              <p className="text-[18px]">{e}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section aria-labelledby="land" className="section-y">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <h2 id="land" className="t-h2">
          Other people's hills
        </h2>
        <div className="flex max-w-[680px] flex-col gap-5">
          <p>In Scotland you have a right to be on most land if you behave responsibly. The Scottish Outdoor Access Code spells out how. In spring that means wide berths around ewes and lambs, paths instead of shortcuts, and dogs on a short lead or close at heel, usually from April to July, when birds nest on the ground.</p>
          <p>Holyrood Park has its own rules and its own closures. Part of the Radical Road has been shut for years because of falling rock, and park roads close to cars at times. Check the Historic Environment Scotland page before you go.</p>
          <p className="text-mute">
            More in <TextLink to="/journal/lambs-larks-and-leads" className="text-ink">Lambs, larks and leads</TextLink>, <TextLink to="/journal/haar-explained" className="text-ink">Haar, explained</TextLink> and our <TextLink to="/code-of-conduct" className="text-ink">code of conduct</TextLink>.
          </p>
          <ConceptNote>General information, checked in December 2026, from a club that does not exist. It does not replace training, a map or a current forecast.</ConceptNote>
        </div>
      </div>
    </section>
  </>
);
