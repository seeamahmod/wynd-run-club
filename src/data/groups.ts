/** Easy pace in seconds for one kilometre. The bar on the home page shows `bar` percent of its track, as in the design. */
export type Group = {
  slug: string;
  name: string;
  seconds: number;
  bar: number;
  distance: string;
  leader: string;
  line: string;
  about: string[];
  suits: string[];
  notYet: string;
  week: { day: string; what: string }[];
  climbs: string;
};

export const groups: Group[] = [
  {
    slug: "heather",
    name: "Heather",
    seconds: 405,
    bar: 31.7,
    distance: "5 to 8 km",
    leader: "ailsa-grant",
    line: "Chat pace, with walking on anything steep.",
    about: [
      "Heather is where nearly everybody starts and where a good number of us stay, because the conversation is better. We jog the flat, walk the steep parts and stop for views, gates, dogs and shoelaces.",
      "Ailsa leads from the front and there is always someone at the back whose only job is to be at the back. If you are worried about being last, you cannot be. That place is taken.",
    ],
    suits: ["You can jog for about 20 minutes, or nearly", "You are new to hills, or new to Edinburgh", "You are coming back after a break and have been told you can run"],
    notYet: "If 20 minutes sounds like a lot, start with Leith Easy Miles on a Tuesday. It is flat, and nobody counts the walking.",
    week: [
      { day: "Tuesday", what: "Leith Easy Miles, 6 km beside the water" },
      { day: "Wednesday", what: "Blackford After Work, the short version" },
      { day: "Saturday", what: "Saturday Hills, with a walk up the last bit" },
    ],
    climbs: "We walk when talking stops. That is the whole method.",
  },
  {
    slug: "thistle",
    name: "Thistle",
    seconds: 350,
    bar: 51.7,
    distance: "8 to 12 km",
    leader: "ruaridh-bain",
    line: "Steady running, some hills in one go.",
    about: [
      "Thistle runs most of the way and walks the bits that deserve it. You can still talk, although the sentences get shorter on Blackford Hill.",
      "Ruaridh plans the loops so that there is a way to cut each one short. He calls these escape points. Everybody else calls them good judgement.",
    ],
    suits: ["You run two or three times a week", "10 km is a normal Sunday, not an event", "You would like hills to feel less personal"],
    notYet: "If an 8 km loop still feels long, stay in Heather until it feels ordinary. Nobody is keeping score.",
    week: [
      { day: "Tuesday", what: "Leith Easy Miles, then a few strides" },
      { day: "Wednesday", what: "Blackford After Work, the full loop" },
      { day: "Saturday", what: "Saturday Hills, running to the last steep part" },
    ],
    climbs: "Short steps, hands off knees until the ground really tips up.",
  },
  {
    slug: "granite",
    name: "Granite",
    seconds: 300,
    bar: 74.2,
    distance: "10 to 16 km",
    leader: "morven-kerr",
    line: "Regular training, usually with a race in mind.",
    about: [
      "Granite is for people who have started saying things like \"easy week\" and meaning it. We run hills on Thursday, long on Sunday, and Morven reads the splits you send her. All of them.",
      "The pace on paper is five minutes a kilometre on flat ground. On the Pentlands it is whatever the Pentlands say it is.",
    ],
    suits: ["You run three or four times a week", "You are training for a half marathon or a hill race", "You can hold back on easy days, or want to learn"],
    notYet: "If 5:00 per kilometre is your race pace and not your easy pace, Thistle will make you faster than Granite will.",
    week: [
      { day: "Thursday", what: "Old Town Stairs, 14 flights with recovery" },
      { day: "Saturday", what: "Saturday Hills, plus a second loop" },
      { day: "Sunday", what: "Pentland Long Run, 18 km" },
    ],
    climbs: "Run what you can hold, walk hard when walking is quicker.",
  },
  {
    slug: "ridge",
    name: "Ridge",
    seconds: 260,
    bar: 94.2,
    distance: "14 to 22 km",
    leader: "callum-iredale",
    line: "Long days, rough ground, very little fuss.",
    about: [
      "Ridge is the small group. It goes further and faster, often off the path, and carries its own map, food and spare layer. Callum checks the bags. He is polite about it, and he does check.",
      "The rule still holds. We wait at the top, even when it is blowing sideways and the top is not a nice place to stand.",
    ],
    suits: ["You run five or so days a week and have done so for a while", "You are comfortable on steep, wet, trackless ground", "You can find your way when the cloud comes down"],
    notYet: "Fast on roads but new to hills? Come with Granite for a season. Descending is a skill, and it is best learned where the grass is soft.",
    week: [
      { day: "Thursday", what: "Old Town Stairs, then home the long way" },
      { day: "Friday", what: "Canal at Dawn, very easy" },
      { day: "Sunday", what: "Pentland Long Run, with an extra top or two" },
    ],
    climbs: "Steady up, tidy down, and eat before you are hungry.",
  },
];

export const paceText = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** Finish time at an even pace, written as h:mm:ss or mm:ss. */
export function timeFor(km: number, seconds: number) {
  const total = Math.round(km * seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}
