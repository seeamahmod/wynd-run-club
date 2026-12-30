import { useEffect, useRef, useState } from "react";
import { Crumbs } from "../components/PageHead";
import { ButtonLink, PlainButton, TextLink } from "../components/ui";
import { groups, paceText } from "../data/groups";
import { paths } from "../data/types";

/* Every answer points to a group: 0 Heather, 1 Thistle, 2 Granite, 3 Ridge. */
const questions = [
  { q: "How long can you run without stopping?", options: ["Up to 20 minutes, or I am not sure", "About 45 minutes", "An hour and a half, most weekends", "Longer than I admit to my family"] },
  { q: "How does an easy kilometre feel to you?", options: ["Seven minutes or more, with a chat", "Around six minutes", "Around five minutes", "Closer to four and a half"] },
  { q: "A steep hill appears. What do you do?", options: ["Walk it and enjoy the view", "Run until it bites, then walk", "Run it, slowly", "Look for the one behind it"] },
  { q: "How many times a week do you run?", options: ["Once, when I remember", "Two or three times", "Three or four times", "Five or more"] },
] as const;

const reasons = ["how long you can keep going", "your easy kilometre", "what you do on hills", "how often you run"];

/** The middle of the answers, rounded down: starting easy is always the better mistake. */
const result = (answers: number[]) => Math.min(groups.length - 1, Math.floor(answers.reduce((a, b) => a + b, 0) / answers.length + 0.25));

export function PaceQuizPage() {
  const [answers, setAnswers] = useState<number[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const step = answers.length;
  const done = step === questions.length;

  // Keyboard and screen reader users follow the quiz from question to question.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (next: number[]) => {
    moved.current = true;
    setAnswers(next);
  };

  return (
    <div className="wrap grid gap-10 pt-24 pb-18 md:pt-28 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:pt-33 lg:pb-30">
      <div>
        <Crumbs trail={[{ to: "/pace-groups", label: "Pace groups" }]} />
        <h1 className="t-page mt-4">The pace quiz</h1>
        <p className="t-lead mt-5 max-w-[400px] text-mute">Four questions, about a minute. No wrong answers, only optimistic ones.</p>
      </div>
      <div className="rounded-photo bg-white p-6 md:p-10 lg:min-h-[560px]">
        <ol aria-hidden="true" className="flex gap-2">
          {questions.map((q, i) => (
            <li key={q.q} className="h-1.5 grow overflow-hidden rounded-full bg-line">
              <span className={`block h-full origin-left rounded-full bg-heather transition-transform duration-500 ease-out-soft ${i < step ? "" : "scale-x-0"}`} />
            </li>
          ))}
        </ol>
        {done ? <Result answers={answers} heading={heading} /> : (
          <div key={step} className="step-in mt-8">
            <p className="t-small text-mute">
              Question {step + 1} of {questions.length}
            </p>
            <h2 ref={heading} tabIndex={-1} className="t-h3 mt-2 outline-none">
              {questions[step].q}
            </h2>
            <ul className="mt-7 flex flex-col gap-3">
              {questions[step].options.map((o, i) => (
                <li key={o}>
                  <button type="button" onClick={() => go([...answers, i])} className="flex min-h-15 w-full items-center gap-4 rounded-tile border border-line px-5 py-4 text-left text-[17px] leading-[1.35] font-medium transition-colors duration-300 hover:border-ink hover:bg-paper">
                    <span aria-hidden="true" className="t-small w-5 shrink-0 text-heather">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {o}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {step > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            <PlainButton onClick={() => go(answers.slice(0, -1))}>Back</PlainButton>
            {done && <PlainButton onClick={() => go([])}>Start again</PlainButton>}
          </div>
        )}
      </div>
    </div>
  );
}

function Result({ answers, heading }: { answers: number[]; heading: React.RefObject<HTMLHeadingElement | null> }) {
  const at = result(answers);
  const group = groups[at];
  const strong = answers.findIndex((a) => a > at);
  return (
    <div role="status" className="step-in mt-8 flex flex-col items-start gap-5">
      <p className="t-small text-mute">Your group</p>
      <h2 ref={heading} tabIndex={-1} className="t-page text-heather outline-none">
        {group.name}
      </h2>
      <p className="t-lead">
        {paceText(group.seconds)} per kilometre, {group.distance}. {group.line}
      </p>
      <p className="text-mute">
        {strong >= 0 && groups[at + 1]
          ? `Going by ${reasons[strong]}, you may be ready for ${groups[at + 1].name} soon. Start here, and move when it feels easy.`
          : "Your answers agree with each other, which is rarer than you think."}{" "}
        If it turns out wrong, <TextLink to="/pace-groups" className="text-ink">swap groups</TextLink> at the first wait.
      </p>
      <ButtonLink to={paths.group(group.slug)}>Meet {group.name}</ButtonLink>
    </div>
  );
}
