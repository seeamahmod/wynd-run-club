import type { PhotoName } from "./photos";

export type Point = [km: number, metres: number];
export type Route = {
  slug: string;
  name: string;
  photo: PhotoName;
  alt: string;
  km: number;
  climb: number;
  high: string;
  surface: string;
  shape: string;
  line: string;
  about: string[];
  /** Approximate height above sea level along the way. The page draws its profile from this. */
  profile: Point[];
  marks: { km: number; name: string; note: string }[];
  start: string;
  arrive: string;
  escape: string[];
  coffee: string;
  care: string;
};

export const routes: Route[] = [
  {
    slug: "arthurs-seat",
    name: "Arthur's Seat",
    photo: "hero",
    alt: "Six runners in a line on the slope of Arthur's Seat at sunrise, with Edinburgh below in the mist",
    km: 8.4,
    climb: 250,
    high: "251 m",
    surface: "Park road, grass, worn rock near the top",
    shape: "Loop",
    line: "One extinct volcano, once round and once up.",
    about: [
      "This is the Saturday route and the reason most of us joined. It drops from Dunsapie Loch, goes round the south side on the park road, and only then climbs, when your legs have stopped arguing.",
      "The last hundred metres are rock polished by a few centuries of visitors. In the wet it is slippery and we use our hands. Nobody has ever looked elegant there.",
    ],
    profile: [[0, 110], [1.2, 75], [2.4, 60], [3.3, 80], [4, 140], [4.8, 251], [5.5, 150], [6.2, 95], [7.2, 55], [8.4, 110]],
    marks: [
      { km: 0, name: "Dunsapie Loch", note: "Away downhill, which is a trick." },
      { km: 2.4, name: "Queen's Drive", note: "The low point on the south side." },
      { km: 4.8, name: "The summit", note: "We wait here until the last runner is up." },
      { km: 7.2, name: "St Margaret's Loch", note: "Swans. Give them room." },
      { km: 8.4, name: "Back at Dunsapie", note: "One last climb nobody mentions beforehand." },
    ],
    start: "Dunsapie Loch, on the east side of Holyrood Park",
    arrive: "Walk or jog up from the gate by St Margaret's Loch, about 20 minutes. Do not plan on driving to the loch: the High Road and its car park are often shut to cars, and were when we last looked.",
    escape: ["At 3.3 km, stay on the park road and follow it round to the palace", "At 6.2 km, take the valley path down to the palace side"],
    coffee: "A cafe on the corner outside the park. We take the long table and leave it tidy.",
    care: "Holyrood Park is looked after by Historic Environment Scotland. Part of the Radical Road under Salisbury Crags has been closed for years because of falling rock, and other paths and roads shut at times. We follow the signs, even the annoying ones.",
  },
  {
    slug: "calton-hill",
    name: "Calton Hill",
    photo: "old-town-stairs",
    alt: "A runner climbs wet stone steps between Old Town houses, with Edinburgh Castle behind",
    km: 5,
    climb: 110,
    high: "about 100 m",
    surface: "Cobbles, stone steps, tarmac",
    shape: "Zigzag",
    line: "Short, steep, and full of stairs.",
    about: [
      "The Old Town was built on a ridge, so every close off the Royal Mile is a staircase looking for a runner. We use the wide ones, early, before anyone has to share them.",
      "It ends on Calton Hill among the monuments, where a half finished temple reminds you that not everything needs to be completed.",
    ],
    profile: [[0, 85], [0.6, 58], [0.9, 88], [1.5, 58], [1.9, 85], [2.5, 50], [3.2, 48], [3.9, 74], [4.3, 102], [5, 70]],
    marks: [
      { km: 0, name: "Royal Mile", note: "Meet by the lamp. You will know it." },
      { km: 0.9, name: "First flights", note: "Down one close, up the next." },
      { km: 2.5, name: "Foot of the Canongate", note: "The lowest point. Shake your legs out." },
      { km: 4.3, name: "Calton Hill", note: "Firth of Forth on one side, castle on the other." },
      { km: 5, name: "Waterloo Place", note: "Down the steps and off to work." },
    ],
    start: "The top half of the Royal Mile, on the pavement side",
    arrive: "About ten minutes on foot from Waverley station, uphill, sorry.",
    escape: ["Anywhere. You are never more than five minutes from a street with buses"],
    coffee: "Take away, on the wall at the top, if the wind allows.",
    care: "People live in these closes. We whisper before eight, we never take the narrow stairs two abreast, and in frost we move the session to a slope with no steps.",
  },
  {
    slug: "water-of-leith",
    name: "Water of Leith",
    photo: "leith-easy-miles",
    alt: "Two runners chat on a leafy riverside path by a stone bridge",
    km: 6,
    climb: 20,
    high: "about 25 m",
    surface: "Tarmac and packed path, some leaves",
    shape: "One way",
    line: "Follow the river until it turns into a harbour.",
    about: [
      "From Stockbridge the path slips below the streets and follows the water all the way to Leith. You can hear the traffic now and then, but you have to try.",
      "It runs gently downhill the whole way, which makes everybody feel fit. We do not point out the reason.",
    ],
    profile: [[0, 24], [1, 21], [1.6, 24], [2.6, 17], [3.5, 14], [4.2, 17], [5, 9], [6, 4]],
    marks: [
      { km: 0, name: "Stockbridge", note: "Meet by the bridge." },
      { km: 1.6, name: "Canonmills", note: "A short stretch of street, then back down." },
      { km: 3.5, name: "Warriston", note: "Old railway, big trees, very quiet." },
      { km: 6, name: "The Shore, Leith", note: "Water, and somewhere to sit beside it." },
    ],
    start: "The bridge in Stockbridge",
    arrive: "Stockbridge is a walk or a short bus ride down the hill from Princes Street.",
    escape: ["At Canonmills, climb the steps to the street and take a bus", "At Warriston, join the cycle path network and turn for home"],
    coffee: "On The Shore. Then the bus back up, because we are not fanatics.",
    care: "It is a shared path. We run in twos at most, say hello to walkers and slow down for bikes. Parts of the walkway close now and then for repairs, so we check first.",
  },
  {
    slug: "blackford-hill",
    name: "Blackford Hill",
    photo: "route-blackford",
    alt: "A stony path climbs through gorse and rough grass to a rocky hilltop in low sun",
    km: 7,
    climb: 250,
    high: "about 205 m, on the Braids",
    surface: "Grass, woodland path, some mud",
    shape: "Loop",
    line: "Two hills, one burn and a view of everything.",
    about: [
      "Blackford Hill is the friendly one: ten minutes up from the pond and you can see the castle, the Forth and the weather that is coming for you.",
      "We drop behind it into the Hermitage of Braid, where the burn runs through old trees, then climb out onto the Braid Hills and come back the way the light is better.",
    ],
    profile: [[0, 75], [0.9, 164], [1.8, 85], [3, 150], [3.7, 205], [4.6, 140], [5.6, 82], [6.2, 120], [7, 75]],
    marks: [
      { km: 0, name: "Blackford Pond", note: "Ducks watch us warm up." },
      { km: 0.9, name: "Blackford Hill", note: "First wait of the evening." },
      { km: 1.8, name: "Hermitage of Braid", note: "Down in the trees, beside the burn." },
      { km: 3.7, name: "Braid Hills", note: "The highest point. Second wait." },
      { km: 7, name: "Back at the pond", note: "The ducks are not impressed." },
    ],
    start: "Blackford Pond, south of Marchmont",
    arrive: "Buses run close by along the Morningside and Mayfield sides. Check the Lothian Buses app for the day.",
    escape: ["At 1.8 km, follow the burn west out to Braid Road", "At 5.6 km, skip the last rise and keep to the valley path"],
    coffee: "A thermos, on the bench. We take turns and Ruaridh's is the best.",
    care: "There is a golf course on the Braids. We stay on the paths, look both ways and accept that the ball has priority.",
  },
  {
    slug: "pentland-hills",
    name: "Pentland Hills",
    photo: "pentland-long-run",
    alt: "Four runners follow a grassy ridge in the Pentland Hills under broken cloud",
    km: 18,
    climb: 620,
    high: "579 m, Scald Law",
    surface: "Track, grass ridge, peat after rain",
    shape: "Loop",
    line: "Out by the reservoirs, home along the tops.",
    about: [
      "This is the big one. The way out is gentle, past Glencorse and Loganlea, and gives you time to eat something. Then the path turns up to Scald Law, the highest of the Pentlands, and the rest of the morning is ridge.",
      "Carnethy and Turnhouse Hill follow, each with its own climb and its own opinion about your knees. On a clear day you can see Fife. On most days you can see Callum.",
    ],
    profile: [[0, 200], [1.5, 245], [3.5, 235], [6, 290], [7.5, 430], [8.8, 579], [9.6, 475], [10.6, 573], [11.8, 420], [12.6, 506], [14.5, 240], [16, 285], [18, 200]],
    marks: [
      { km: 0, name: "Flotterstone", note: "Bags checked, laces checked, away." },
      { km: 3.5, name: "Glencorse Reservoir", note: "The last easy kilometres." },
      { km: 8.8, name: "Scald Law", note: "The top. We wait, whatever the wind says." },
      { km: 10.6, name: "Carnethy Hill", note: "Stones on top. Mind your ankles." },
      { km: 12.6, name: "Turnhouse Hill", note: "Last summit, long grassy descent." },
    ],
    start: "Flotterstone, off the A702 south of the city",
    arrive: "We share cars from Holyrood at 07:15. There is a bus down the A702 as well, with fewer services on Sundays, so check the timetable.",
    escape: ["At 6 km, turn round and come back by the reservoirs", "Between Scald Law and Carnethy, drop north to Loganlea and take the road out", "Below Carnethy, the same again"],
    coffee: "Wherever is open on the way home. Muddy shoes stay in the car.",
    care: "Real hills with real weather. Everyone carries a waterproof, hat, gloves, food and a phone. Sheep graze here all year, so dogs stay at home for this one.",
  },
  {
    slug: "corstorphine-hill",
    name: "Corstorphine Hill",
    photo: "route-corstorphine",
    alt: "A stony woodland path covered in fallen beech leaves",
    km: 6.5,
    climb: 150,
    high: "about 160 m",
    surface: "Woodland path, roots, a few steps",
    shape: "Figure of eight",
    line: "A wood with a tower in it, ten minutes from a ring road.",
    about: [
      "Corstorphine is the hill people forget, which suits us. It is all trees, with a stone tower at the top put up in memory of Sir Walter Scott, and more small paths than anyone has managed to count.",
      "We run it as a figure of eight so that nobody can get properly lost. People have still managed.",
    ],
    profile: [[0, 110], [0.8, 160], [1.8, 100], [2.9, 75], [3.8, 125], [4.7, 155], [5.6, 90], [6.5, 110]],
    marks: [
      { km: 0, name: "Clermiston Road North", note: "Start at the small car park." },
      { km: 0.8, name: "The tower", note: "First pass, and first wait." },
      { km: 2.9, name: "The north end", note: "Lowest point, good for a breather." },
      { km: 4.7, name: "The tower, again", note: "It looks different from this side. Honest." },
      { km: 6.5, name: "Back at the gate", note: "Leaves in your socks." },
    ],
    start: "The car park on Clermiston Road North",
    arrive: "Several buses stop along Queensferry Road and St John's Road, then it is a short walk up.",
    escape: ["At 2.9 km, leave by the Queensferry Road side", "At the tower, any path going west brings you to Clermiston Road"],
    coffee: "Back in Corstorphine village, down the hill.",
    care: "It is a local nature reserve and badgers live here. We keep to the paths, keep dogs close, and leave the setts alone.",
  },
  {
    slug: "union-canal",
    name: "Union Canal",
    photo: "route-canal",
    alt: "Still water between green banks full of wild flowers",
    km: 8,
    climb: 10,
    high: "about 75 m",
    surface: "Towpath, narrow in places",
    shape: "Out and back",
    line: "Flat as a promise, straight out of town.",
    about: [
      "The canal follows one contour line, so there is no hill at all. We include it because legs need a day off and because the herons are up early too.",
      "Turn round at the Slateford Aqueduct, high above the river, and come back facing the light.",
    ],
    profile: [[0, 73], [1, 73], [1.4, 76], [1.8, 73], [4, 73], [6.2, 73], [6.6, 76], [7, 73], [8, 73]],
    marks: [
      { km: 0, name: "Lochrin Basin", note: "Boats asleep, mostly." },
      { km: 1.4, name: "First bridges", note: "Duck, if you are Dougie." },
      { km: 4, name: "Slateford Aqueduct", note: "Turn before the narrow cobbles." },
      { km: 8, name: "Lochrin Basin", note: "Done before most people's alarm." },
    ],
    start: "Lochrin Basin, at the city end of the canal",
    arrive: "Fifteen minutes on foot from Haymarket or Lothian Road.",
    escape: ["Steps lead up to the street at most bridges"],
    coffee: "By the basin, on a bench, watching commuters hurry.",
    care: "The path is shared, narrow and has water on one side. Single file, bells respected, head torches pointing down.",
  },
  {
    slug: "portobello",
    name: "Portobello",
    photo: "route-portobello",
    alt: "Grey sky over a rough green shore with small waves and a red flag",
    km: 6,
    climb: 10,
    high: "about 5 m",
    surface: "Paved promenade, sand if you insist",
    shape: "Out and back",
    line: "Edinburgh's seaside, with proper sea air.",
    about: [
      "Nearly two miles of promenade with the Forth beside you the whole way. In summer we go early and have it to ourselves, apart from the swimmers, who are a different kind of brave.",
      "There is always wind. If it is behind you on the way out, please do not mention your pace.",
    ],
    profile: [[0, 4], [1, 5], [1.6, 4], [3, 6], [4.4, 4], [5, 5], [6, 4]],
    marks: [
      { km: 0, name: "Seafield end", note: "Start with the sea on your left." },
      { km: 1.6, name: "The middle", note: "Bakeries. Be strong." },
      { km: 3, name: "Joppa", note: "Touch the wall and turn." },
      { km: 6, name: "Seafield end", note: "Swim if you like. We will hold your towel." },
    ],
    start: "The west end of the promenade, off Seafield Road East",
    arrive: "Buses run down to Portobello from the centre, less often before 06:00, so many of us cycle.",
    escape: ["Every side street leads back to the High Street"],
    coffee: "On the prom, in the first place with its lights on.",
    care: "No swimming alone, and never after heavy rain without checking the water quality signs.",
  },
];
