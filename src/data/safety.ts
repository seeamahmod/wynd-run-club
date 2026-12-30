export const checks = [
  { title: "The evening before", text: "The leader reads the mountain forecast from MWIS, which covers the Pentlands within its Southern Uplands area, and the Met Office forecast for the city. If they disagree, we believe the worse one." },
  { title: "By nine at night", text: "Any change goes on the run page: go, lower ground, or off. If it says go, somebody will be there, even if it is only Dougie." },
  { title: "At the start", text: "We count heads, look at shoes, and ask who is new and who is sore. Pentland runs have a kit check. It takes two minutes." },
  { title: "On the hill", text: "One leader in front, one at the back. We stop at every junction and every top until the number is right again." },
];

export const kitLists: { title: string; for: string; items: string[] }[] = [
  { title: "Town and river", for: "Leith, canal, Portobello", items: ["Running shoes you trust", "A light and something bright in winter", "Bus fare", "A layer for afterwards"] },
  { title: "City hills", for: "Arthur's Seat, Blackford, Corstorphine", items: ["Shoes with grip", "Light waterproof", "Hat or cap", "Water on warm days", "Head torch after dark"] },
  { title: "Pentlands", for: "Sunday long run, hill races", items: ["Waterproof jacket, trousers in winter", "Hat and gloves, all year", "Food and at least 500 ml of water", "Map, compass and whistle", "Charged phone and a foil blanket"] },
];

export const calls = [
  { wind: "Light wind, dry", what: "Everything goes ahead", tone: "leaf" },
  { wind: "Rain, or a strong breeze", what: "On, with a jacket and fewer photos", tone: "leaf" },
  { wind: "Haar or low cloud", what: "City hills only, groups stay together", tone: "ochre" },
  { wind: "Gales on the tops", what: "Pentlands off, we run the river", tone: "ochre" },
  { wind: "Ice, lightning or a weather warning", what: "Off. Coffee still happens", tone: "heather" },
] as const;

export const emergency = [
  "Stop, get everyone out of the wind and put on every layer you have.",
  "Call 999, ask for the Police, then for Mountain Rescue. Give a grid reference or the nearest named place, and say what is wrong.",
  "Weak signal? A text to 999 can work, but only if your phone is already registered. Text the word register to 999 today and follow the reply.",
  "Nobody answering? Six blasts on a whistle or six flashes of a torch, wait one minute, repeat.",
  "Stay where you are unless it is dangerous to stay. Keep the phone line free.",
];

export const conduct: { title: string; text: string }[] = [
  { title: "We wait at the top", text: "And at junctions, gates and bus stops. If the group is waiting for you, there is no need to say sorry. If you are the one waiting, look at the view, not at your watch." },
  { title: "Nobody runs alone at the back", text: "Every group has a named back runner. If you see someone drift off the end, drop back and talk to them." },
  { title: "Talk to people, not about them", text: "No comments on anyone's body, speed, clothes or shoes, unless a lace is undone. No jokes that need explaining afterwards." },
  { title: "Everyone means everyone", text: "Whatever your age, background, faith, gender, body or budget, you are welcome. Harassment of any kind ends your time with the club. There is no second conversation about it." },
  { title: "Share the path", text: "Slow down for walkers, prams, horses and people with bad balance. Two abreast at most in town, single file on the towpath, whisper in the closes before eight." },
  { title: "Leave the hill as it was", text: "Take your rubbish and one piece of somebody else's. Leave gates as you found them. Give sheep and nesting birds a wide berth and keep dogs on short leads when we ask." },
  { title: "Be honest about how you feel", text: "Tell the leader if you are ill, injured or not sure. It is much easier to change a plan at the start than halfway up." },
  { title: "Say something", text: "If something felt wrong, tell any leader or write to Ailsa. We listen first, we keep it private as far as we safely can, and we tell you what happens next." },
];
