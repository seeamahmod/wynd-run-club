import type { PhotoName } from "./photos";

export type Terrain = "Road" | "Trail" | "Hills";
export type Run = {
  slug: string;
  name: string;
  terrain: Terrain;
  photo: PhotoName;
  alt: string;
  /** Text on the white chip */
  when: string;
  day: string;
  time: string;
  /** Six runs happen every week. The others are extras. */
  rhythm: "weekly" | "monthly" | "seasonal";
  rhythmText: string;
  badge: string;
  place: string;
  chips: [string, string, string];
  route: string;
  leader: string;
  groups: string[];
  line: string;
  about: string[];
  meet: string;
  length: string;
  plan: { time: string; what: string }[];
  bring: string[];
};

export const terrains: Terrain[] = ["Road", "Trail", "Hills"];

export const runs: Run[] = [
  {
    slug: "saturday-hills",
    name: "Saturday Hills",
    terrain: "Hills",
    photo: "saturday-hills",
    alt: "A woman runs along a stony path through purple heather above a loch",
    when: "Sat · 07:30",
    day: "Saturday",
    time: "07:30",
    rhythm: "weekly",
    rhythmText: "Every Saturday",
    badge: "12 spots left",
    place: "Arthur's Seat, from Dunsapie Loch",
    chips: ["8.4 km", "251 m up", "All paces"],
    route: "arthurs-seat",
    leader: "ailsa-grant",
    groups: ["heather", "thistle", "granite", "ridge"],
    line: "All four groups, one hill, one coffee order.",
    about: [
      "The run the club was built around. All four groups leave together, split up within a minute, and meet again on the summit of Arthur's Seat, where the fast ones learn patience.",
      "Heather walks the last climb and still has time for the view. Ridge usually goes round twice and says very little about it.",
    ],
    meet: "Dunsapie Loch at 07:30. New here? Meet Ailsa at the gate by St Margaret's Loch at 07:10 and walk up with her. Look for the heather flag.",
    length: "About 1 hour 15 for Heather, with waiting",
    plan: [
      { time: "07:10", what: "New runners meet at the gate by St Margaret's Loch" },
      { time: "07:30", what: "Everyone leaves Dunsapie Loch, groups sorted" },
      { time: "08:10", what: "First runners on the summit. They wait" },
      { time: "09:00", what: "Coffee, long table, no speeches" },
    ],
    bring: ["Shoes with some grip", "A light waterproof", "Water", "Money for coffee"],
  },
  {
    slug: "leith-easy-miles",
    name: "Leith Easy Miles",
    terrain: "Road",
    photo: "leith-easy-miles",
    alt: "A man and a woman run side by side on an autumn riverside path",
    when: "Tue · 18:30",
    day: "Tuesday",
    time: "18:30",
    rhythm: "weekly",
    rhythmText: "Every Tuesday",
    badge: "Beginner friendly",
    place: "Water of Leith, from Stockbridge",
    chips: ["6 km", "Flat", "6:45/km"],
    route: "water-of-leith",
    leader: "hannah-oduya",
    groups: ["heather", "thistle"],
    line: "The gentle one. Come to this first if hills worry you.",
    about: [
      "Six flat kilometres beside the river, at a pace where you can finish a story. Hannah leads, and she has never once said \"push\".",
      "It is one way, so you finish at the harbour in Leith and take the bus home feeling as if you have been somewhere.",
    ],
    meet: "The bridge in Stockbridge, 18:20 for 18:30.",
    length: "About 40 minutes of running",
    plan: [
      { time: "18:20", what: "Hello, names, which knee is it today" },
      { time: "18:30", what: "Down the steps and along the water" },
      { time: "18:50", what: "Regroup at Canonmills, bus stop for anyone who has had enough" },
      { time: "19:15", what: "The Shore. Something warm, then the bus" },
    ],
    bring: ["Any running shoes", "A light from October to March", "Bus fare back"],
  },
  {
    slug: "old-town-stairs",
    name: "Old Town Stairs",
    terrain: "Hills",
    photo: "old-town-stairs",
    alt: "A runner climbs wet stone steps in the Old Town by lamplight, the castle behind him",
    when: "Thu · 06:30",
    day: "Thursday",
    time: "06:30",
    rhythm: "weekly",
    rhythmText: "Every Thursday",
    badge: "Lit route",
    place: "Royal Mile closes and Calton Hill",
    chips: ["5 km", "14 stairs", "Intervals"],
    route: "calton-hill",
    leader: "morven-kerr",
    groups: ["thistle", "granite", "ridge"],
    line: "Fourteen staircases before breakfast.",
    about: [
      "A coached session on the best gym equipment in the city, all of it several hundred years old. You climb fourteen flights with an easy jog in between, and Morven tells you which ones to take slowly.",
      "It is not a race. The stairs have been winning for a very long time.",
    ],
    meet: "The Royal Mile, by the lamp near the top of the closes, 06:25.",
    length: "50 minutes, including a proper warm up",
    plan: [
      { time: "06:30", what: "Ten minutes easy, then drills on the flat" },
      { time: "06:45", what: "Flights one to seven, walking down" },
      { time: "07:00", what: "Flights eight to thirteen. It goes quiet" },
      { time: "07:15", what: "The last one is Calton Hill. We wait at the top" },
    ],
    bring: ["Shoes that grip on wet stone", "A quiet voice", "A layer for the top"],
  },
  {
    slug: "pentland-long-run",
    name: "Pentland Long Run",
    terrain: "Trail",
    photo: "pentland-long-run",
    alt: "Four runners on a grassy ridge in the Pentland Hills",
    when: "Sun · 08:00",
    day: "Sunday",
    time: "08:00",
    rhythm: "weekly",
    rhythmText: "Every Sunday",
    badge: "Car share",
    place: "Flotterstone to Scald Law",
    chips: ["18 km", "620 m up", "Granite group"],
    route: "pentland-hills",
    leader: "callum-iredale",
    groups: ["granite", "ridge"],
    line: "A morning on the ridge, home for lunch.",
    about: [
      "Out by the reservoirs, up to Scald Law, back along the tops. It is the run we talk about on Tuesdays and complain about on Sundays, in that order.",
      "You need to be happy running for two hours and carrying your own kit. If you are not there yet, ask us. That is what the plan is for.",
    ],
    meet: "Flotterstone at 08:00, or the car share at Holyrood at 07:15.",
    length: "2 hours to 2 hours 30, depending on the wind",
    plan: [
      { time: "07:15", what: "Cars leave Holyrood" },
      { time: "08:00", what: "Kit check at Flotterstone, then away" },
      { time: "09:00", what: "Scald Law. Everybody eats something" },
      { time: "10:20", what: "Off the hill, dry socks, loud music" },
    ],
    bring: ["Waterproof jacket", "Hat and gloves, all year", "Food and 500 ml of water", "A charged phone"],
  },
  {
    slug: "blackford-after-work",
    name: "Blackford After Work",
    terrain: "Hills",
    photo: "run-blackford",
    alt: "Two runners in light jackets on a wet hill road at dusk",
    when: "Wed · 18:30",
    day: "Wednesday",
    time: "18:30",
    rhythm: "weekly",
    rhythmText: "Every Wednesday",
    badge: "Head torches",
    place: "Blackford Hill, from the pond",
    chips: ["7 km", "250 m up", "Two loops"],
    route: "blackford-hill",
    leader: "ruaridh-bain",
    groups: ["heather", "thistle"],
    line: "The quickest way to forget a meeting.",
    about: [
      "Ten minutes after leaving the pond you are above the city with the lights coming on. It fixes most Wednesdays.",
      "There is a 4 km version over Blackford Hill only, and the full loop over the Braids. Decide at the first wait, not before.",
    ],
    meet: "Blackford Pond, by the gate, 18:20.",
    length: "45 minutes to an hour",
    plan: [
      { time: "18:30", what: "Straight up, slowly" },
      { time: "18:45", what: "First top. City lights, short loop or long" },
      { time: "19:05", what: "Braid Hills for the long group" },
      { time: "19:25", what: "Back at the pond, thermos out" },
    ],
    bring: ["Head torch from September to April", "Grippy shoes", "Something bright to wear"],
  },
  {
    slug: "canal-at-dawn",
    name: "Canal at Dawn",
    terrain: "Road",
    photo: "run-canal",
    alt: "A lone runner on a misty waterside path under bare trees",
    when: "Fri · 06:30",
    day: "Friday",
    time: "06:30",
    rhythm: "weekly",
    rhythmText: "Every Friday",
    badge: "Very easy",
    place: "Union Canal, from Lochrin Basin",
    chips: ["8 km", "Flat", "All paces"],
    route: "union-canal",
    leader: "dougie-laing",
    groups: ["heather", "thistle", "ridge"],
    line: "Flat, quiet, and over before the emails.",
    about: [
      "Friday is for recovery, so Dougie runs this at the pace of a man who has nowhere to be. The fast people find it harder than the stairs.",
      "Out to the aqueduct, turn, and back. If the haar is in, you hear the herons before you see them.",
    ],
    meet: "Lochrin Basin, 06:25.",
    length: "45 to 55 minutes",
    plan: [
      { time: "06:30", what: "Off along the towpath, single file" },
      { time: "06:55", what: "Slateford Aqueduct, turn round" },
      { time: "07:20", what: "Back at the basin" },
      { time: "07:30", what: "Bench, flask, home" },
    ],
    bring: ["Head torch in winter", "Any running shoes", "A sense of not hurrying"],
  },
  {
    slug: "corstorphine-woods",
    name: "Corstorphine Woods",
    terrain: "Trail",
    photo: "run-corstorphine",
    alt: "A group of runners in a wet, misty wood",
    when: "Last Sun · 10:00",
    day: "Last Sunday of the month",
    time: "10:00",
    rhythm: "monthly",
    rhythmText: "Monthly, last Sunday",
    badge: "Once a month",
    place: "Corstorphine Hill, by the tower",
    chips: ["6.5 km", "150 m up", "First trail run"],
    route: "corstorphine-hill",
    leader: "yusuf-rahman",
    groups: ["heather", "thistle"],
    line: "Trail running, with training wheels.",
    about: [
      "A gentle introduction to roots, mud and looking where you put your feet. Yusuf stops at every awkward bit and shows two ways over it, one of which is always \"walk\".",
      "It starts at ten because it is Sunday and we are not monsters. Children over 12 are welcome with an adult.",
    ],
    meet: "The car park on Clermiston Road North, 09:50.",
    length: "About an hour, with stops",
    plan: [
      { time: "10:00", what: "Short feet, soft knees, a demonstration" },
      { time: "10:15", what: "Up to the tower the easy way" },
      { time: "10:35", what: "The rooty bit, twice, because it is fun" },
      { time: "11:00", what: "Cake. Somebody always bakes" },
    ],
    bring: ["Trail shoes if you own them", "Socks you do not love", "A towel for the car"],
  },
  {
    slug: "portobello-sunrise",
    name: "Portobello Sunrise",
    terrain: "Road",
    photo: "run-portobello",
    alt: "A golden retriever runs along a wet beach towards the camera in early light",
    when: "Jun to Aug · 05:30",
    day: "First Wednesday, June to August",
    time: "05:30",
    rhythm: "seasonal",
    rhythmText: "Summer only, first Wednesday",
    badge: "Summer only",
    place: "Portobello promenade",
    chips: ["6 km", "Flat", "Dogs welcome"],
    route: "portobello",
    leader: "moira-sneddon",
    groups: ["heather", "thistle", "granite", "ridge"],
    line: "Three mornings a year. Moira insists.",
    about: [
      "In June the sun is up long before you are, so we go and look at it. Six flat kilometres on the prom, then a swim for those who want one and a blanket for those who do not.",
      "Dogs come too, on a short lead on the promenade. They are better at mornings than we are.",
    ],
    meet: "The west end of the promenade, 05:20.",
    length: "40 minutes, plus however long you stay in the water",
    plan: [
      { time: "05:30", what: "East along the prom, into the light" },
      { time: "05:50", what: "Joppa. Turn, wind now behind you, possibly" },
      { time: "06:10", what: "Swim, or hold towels" },
      { time: "06:30", what: "Rolls, then work, salty" },
    ],
    bring: ["A towel", "Warm layers for after", "Your dog, if it likes people"],
  },
];

export const weeklyRuns = runs.filter((r) => r.rhythm === "weekly");
export const extraRuns = runs.filter((r) => r.rhythm !== "weekly");
export const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
