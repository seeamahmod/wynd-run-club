import type { PhotoName } from "./photos";

export type Tone = "heather" | "moss" | "sand" | "stone";
export type Leader = {
  slug: string;
  name: string;
  initials: string;
  tone: Tone;
  role: string;
  since: number;
  photo: PhotoName;
  alt: string;
  line: string;
  about: string[];
  quote: string;
  route: string;
  asks: { q: string; a: string }[];
};

export const leaders: Leader[] = [
  {
    slug: "ailsa-grant",
    name: "Ailsa Grant",
    initials: "AG",
    tone: "heather",
    role: "Club captain, leads Heather",
    since: 2017,
    photo: "leader-ailsa",
    alt: "Ailsa, smiling in a yellow jacket on a brown moor",
    line: "Started the club with a poster and two friends.",
    about: [
      "Ailsa moved back to Edinburgh in 2017, put up one poster in a cafe and expected nobody. Two people came. They ran up Arthur's Seat, she waited at the top, and that became the rule.",
      "She still leads the slowest group because she says that is where the club is. She answers most of the messages too, usually from a bus.",
    ],
    quote: "Nobody remembers how fast you were. They remember if you waited.",
    route: "arthurs-seat",
    asks: [
      { q: "Best weather for a run?", a: "Haar in the city, sun on the top. It happens three times a year and I have seen it twice." },
      { q: "Worst advice you were given?", a: "To buy the shoes a size small. I have eight toenails and an opinion." },
    ],
  },
  {
    slug: "ruaridh-bain",
    name: "Ruaridh Bain",
    initials: "RB",
    tone: "moss",
    role: "Leads Thistle",
    since: 2019,
    photo: "leader-ruaridh",
    alt: "Ruaridh, red hair and short beard, smiling in a blue shirt",
    line: "Knows every shortcut and will show you, once.",
    about: [
      "Ruaridh joined to get out of the house and now plans half our routes. He draws them on paper first, then runs them alone to check where people can bail out.",
      "He makes the best tea on the hill. The secret is that he carries it in two flasks and never says so.",
    ],
    quote: "A good loop has a way out. So does a good party.",
    route: "blackford-hill",
    asks: [
      { q: "Up or down?", a: "Up. Down is where I remember I have a mortgage." },
      { q: "What is always in your bag?", a: "A spare hat. It has never been me who needed it." },
    ],
  },
  {
    slug: "morven-kerr",
    name: "Morven Kerr",
    initials: "MK",
    tone: "sand",
    role: "Coach, leads Granite",
    since: 2018,
    photo: "leader-morven",
    alt: "Morven, long brown hair under a dark knitted hat",
    line: "Reads your splits. Remembers your splits.",
    about: [
      "Morven writes the weekly plans and coaches the Thursday stairs. She used to run a lot harder than was good for her and now spends most of her time telling other people to slow down.",
      "Her plans are short. If a week needs more than four lines, she says, somebody is showing off.",
    ],
    quote: "Easy days easy. If you can sing, sing.",
    route: "calton-hill",
    asks: [
      { q: "Favourite staircase?", a: "The one with the handrail." },
      { q: "One thing beginners get wrong?", a: "They think the walk breaks do not count. They are the training." },
    ],
  },
  {
    slug: "callum-iredale",
    name: "Callum Iredale",
    initials: "CI",
    tone: "stone",
    role: "Leads Ridge and the Pentlands",
    since: 2020,
    photo: "leader-callum",
    alt: "Callum, short dark hair, smiling in a black hooded top",
    line: "Quiet, quick, and very keen on spare gloves.",
    about: [
      "Callum grew up running after sheep in the Borders and never really stopped. He leads the Sunday long run and the spring navigation day, and he can fold a map in a gale.",
      "He checks kit before every hill run. If you have forgotten something he has probably brought two.",
    ],
    quote: "The hill will be there next week. So will I.",
    route: "pentland-hills",
    asks: [
      { q: "Do you ever get lost?", a: "I get delayed, in unfamiliar places." },
      { q: "Best thing to eat on a ridge?", a: "Cold roast potatoes. Salted. I will not be taking questions." },
    ],
  },
  {
    slug: "moira-sneddon",
    name: "Moira Sneddon",
    initials: "MS",
    tone: "heather",
    role: "Leads Portobello Sunrise and the relay",
    since: 2018,
    photo: "leader-moira",
    alt: "Moira, white hair, laughing as she runs in a race",
    line: "Took up running at 61. Has not sat down since.",
    about: [
      "Moira came along to hold coats for her daughter and was handed a number. She now organises the relay teams with a clipboard and a level of authority most armies would envy.",
      "She swims after the summer runs. She does not describe the water as cold. She describes it as awake.",
    ],
    quote: "I started late, so I am not finished.",
    route: "portobello",
    asks: [
      { q: "Any tips for new runners?", a: "Go slower. No, slower than that. There you are." },
      { q: "Proudest result?", a: "Last place, Holyrood Hill Dash. The whole club was at the line." },
    ],
  },
  {
    slug: "dougie-laing",
    name: "Dougie Laing",
    initials: "DL",
    tone: "moss",
    role: "Leads Canal at Dawn",
    since: 2017,
    photo: "leader-dougie",
    alt: "Dougie, grey hair and beard, in a dark green jacket",
    line: "One of the first two. Still here, still early.",
    about: [
      "Dougie saw the poster in 2017 and came because it was raining and he assumed nobody else would. He has led the Friday canal run ever since he admitted that hills on a Friday were a mistake.",
      "He is six foot four, and the canal has a lot of low bridges. This is a matter of record.",
    ],
    quote: "If you are early you get the good bench.",
    route: "union-canal",
    asks: [
      { q: "Why six thirty?", a: "Because five thirty got two votes, both mine." },
      { q: "Hot drink of choice?", a: "Tea. The coffee thing is the club's. I respect it." },
    ],
  },
  {
    slug: "yusuf-rahman",
    name: "Yusuf Rahman",
    initials: "YR",
    tone: "sand",
    role: "Leads Corstorphine Woods, strength class",
    since: 2021,
    photo: "leader-yusuf",
    alt: "Yusuf, full beard and knitted hat, smiling with a rucksack on",
    line: "Teaches people to fall over less.",
    about: [
      "Yusuf runs the monthly woods session and the Monday strength class for coached members. Both are mostly about ankles, which he believes are underrated.",
      "He learned trail running by falling off most of Corstorphine Hill in his first winter, and he can show you exactly where.",
    ],
    quote: "Look where you want to go. Not at the root. Never at the root.",
    route: "corstorphine-hill",
    asks: [
      { q: "One exercise everyone should do?", a: "Stand on one leg while the kettle boils. Swap when it whistles." },
      { q: "Mud: friend or enemy?", a: "Colleague." },
    ],
  },
  {
    slug: "hannah-oduya",
    name: "Hannah Oduya",
    initials: "HO",
    tone: "stone",
    role: "Leads Leith Easy Miles",
    since: 2022,
    photo: "leader-hannah",
    alt: "Hannah, short dark fringe, laughing in low sun",
    line: "Joined as a beginner. Remembers what it felt like.",
    about: [
      "Hannah's first run with us was four hundred metres long, by her own account, followed by a bench. A year and a half later she was leading the Tuesday group, because nobody is better at the first ten minutes.",
      "She keeps the pace honest by talking the entire way. If you cannot answer, she slows down.",
    ],
    quote: "You do not have to like it by the first bridge. Give it until the second.",
    route: "water-of-leith",
    asks: [
      { q: "What nearly stopped you?", a: "The word club. I thought there would be a handshake." },
      { q: "Is there a handshake?", a: "There is a biscuit." },
    ],
  },
];
