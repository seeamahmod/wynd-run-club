import type { Run } from "../data/runs";

const weekday: Record<string, number> = {
  "saturday-hills": 6,
  "leith-easy-miles": 2,
  "old-town-stairs": 4,
  "pentland-long-run": 0,
  "blackford-after-work": 3,
  "canal-at-dawn": 5,
  "corstorphine-woods": 0,
  "portobello-sunrise": 3,
};

function takesPlace(run: Run, day: Date) {
  if (day.getDay() !== weekday[run.slug]) return false;
  if (run.rhythm === "weekly") return true;
  if (run.rhythm === "monthly") {
    // The last one of its month: a week later it is another month.
    return new Date(day.getFullYear(), day.getMonth(), day.getDate() + 7).getMonth() !== day.getMonth();
  }
  return day.getMonth() >= 5 && day.getMonth() <= 7 && day.getDate() <= 7;
}

const label = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

/** The next dates of a run, from tomorrow. Call it in the browser only: it uses the visitor's own calendar. */
export function nextDates(run: Run, amount = 6) {
  const found: { value: string; label: string }[] = [];
  const day = new Date();
  for (let i = 0; i < 430 && found.length < amount; i++) {
    day.setDate(day.getDate() + 1);
    if (takesPlace(run, day)) {
      const value = [day.getFullYear(), day.getMonth() + 1, day.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
      found.push({ value, label: label.format(day) });
    }
  }
  return found;
}
