export type PlanId = "drop-in" | "club" | "coach";
export type Plan = {
  id: PlanId;
  name: string;
  monthly: number;
  note?: string;
  line: string;
  features: string[];
  action: string;
  to: string;
  tag?: string;
};

/** A year costs ten months. */
export const yearly = (monthly: number) => monthly * 10;

export const plans: Plan[] = [
  {
    id: "drop-in",
    name: "Drop in",
    monthly: 0,
    note: "first three runs",
    line: "Try any run with any group. No forms, no card.",
    features: ["Any weekly group run", "A leader at the back of every group", "Coffee meetup after Saturday Hills"],
    action: "Pick a run",
    to: "/runs",
  },
  {
    id: "club",
    name: "Club",
    monthly: 9,
    line: "For regulars who want a plan and a crew to share the climbs.",
    features: ["Everything in Drop in", "Thursday hill sessions with a coach", "Weekly pace group plan by email", "Club kit at cost, race entry help"],
    action: "Become a member",
    to: "/membership/join?plan=club",
    tag: "Most popular",
  },
  {
    id: "coach",
    name: "Club plus Coach",
    monthly: 18,
    line: "Your own monthly plan review for a goal race this year.",
    features: ["Everything in Club", "Monthly one to one plan review", "Strength class on Monday nights", "Pentland navigation day each spring"],
    action: "Talk to a coach",
    to: "/contact?topic=coaching",
  },
];

export const comparison: { what: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { what: "Weekly group runs", values: ["First three", "All of them", "All of them"] },
  { what: "Monthly and summer runs", values: ["First three", true, true] },
  { what: "Someone at the back, always", values: [true, true, true] },
  { what: "Coffee after Saturday Hills", values: [true, true, true] },
  { what: "Thursday stairs with a coach", values: [false, true, true] },
  { what: "Weekly plan by email", values: [false, true, true] },
  { what: "Race builds, eight weeks each", values: [false, true, true] },
  { what: "Club kit", values: ["Look, admire", "At cost", "At cost"] },
  { what: "One to one plan review", values: [false, false, "Monthly"] },
  { what: "Monday strength class", values: [false, false, true] },
  { what: "Navigation day in the Pentlands", values: [false, false, "Each spring"] },
];
