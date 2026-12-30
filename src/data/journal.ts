import type { PhotoName } from "./photos";

export type Block = { heading?: string; text?: string; list?: string[] };
export type Article = {
  slug: string;
  title: string;
  topic: "Hills" | "Weather" | "Training" | "Coffee";
  photo: PhotoName;
  alt: string;
  author: string;
  minutes: number;
  intro: string;
  body: Block[];
  /** Internal pages worth reading next */
  next: { to: string; label: string }[];
};

export const articles: Article[] = [
  {
    slug: "how-to-walk-uphill",
    title: "How to walk uphill without apologising",
    topic: "Hills",
    photo: "post-uphill",
    alt: "Two people climb a rocky hillside into thin cloud",
    author: "ailsa-grant",
    minutes: 4,
    intro: "Every week somebody new starts walking on the climb, turns round and says sorry. Please stop. You have just discovered hill running.",
    body: [
      { heading: "Walking is a gear", text: "On a steep enough slope, walking and running cost about the same and walking leaves you with more at the top. People who race hills for a living walk the steep bits. They do it quickly and with a serious face, but they are walking." },
      { heading: "When to change down", text: "Use talking as the test. If you can say a full sentence, carry on. If it has turned into single words, walk. If it has turned into gestures, you left it a bit late." },
      { heading: "How to do it well", list: ["Shorten your step before the slope makes you", "Lean from the ankles, not from the waist", "Put your hands on your thighs when it gets really steep, and push", "Look a few metres ahead, not at your shoes", "Start running again just before the ground flattens, not after"] },
      { heading: "And at the top", text: "You wait, or you are waited for. Both are part of the job. Turn round, because the view is behind you and that is the bit people forget." },
    ],
    next: [{ to: "/pace-groups/heather", label: "Meet the Heather group" }, { to: "/runs/saturday-hills", label: "Try it on a Saturday" }],
  },
  {
    slug: "haar-explained",
    title: "Haar, explained by people who run in it",
    topic: "Weather",
    photo: "post-haar",
    alt: "A low bank of mist lies across a green moor",
    author: "dougie-laing",
    minutes: 5,
    intro: "You check the forecast. Sunny everywhere. You open the curtains in Leith and there is no street. That is haar.",
    body: [
      { heading: "What it is", text: "Haar is sea fog. When mild, damp air drifts over the cold North Sea it cools, and the water in it turns to mist. A light easterly breeze then carries it up the Forth and into your washing. It is most common between April and September, which is why Edinburgh owns so many summer jackets." },
      { heading: "Why it is wonderful", text: "It is often shallow. Some mornings you run up through it and come out into full sun, with only the tops of the hills showing. It does not happen often, and everyone who has seen it will tell you about it." },
      { heading: "Why it needs respect", text: "It can arrive quickly, it is colder than the day you dressed for, and paths you know look different. On open hills that is enough to walk off in the wrong direction with great confidence." },
      { heading: "What we do", list: ["Stay close enough to see the person ahead and the person behind", "Regroup at every junction, not just the tops", "Put the extra layer on before we are cold", "Swap the ridge for the canal if we cannot see the next marker"] },
    ],
    next: [{ to: "/safety", label: "Hill safety and weather" }, { to: "/routes/arthurs-seat", label: "The Arthur's Seat route" }],
  },
  {
    slug: "find-your-easy-pace",
    title: "Your easy pace is slower than you think",
    topic: "Training",
    photo: "post-pace",
    alt: "Three women in warm jackets jog away from the camera",
    author: "morven-kerr",
    minutes: 5,
    intro: "I ask new members for their easy pace and they tell me their best 5K. These are different numbers, and mixing them up is the most common reason people stop enjoying this.",
    body: [
      { heading: "The talk test", text: "Easy means you can speak in full sentences without planning your breathing around them. Not grunt. Not nod. If you run alone, recite something. The neighbours will cope." },
      { heading: "What the numbers look like", text: "For many club runners, easy is somewhere between one and two minutes per kilometre slower than their 5K race pace. Someone who races 5K in 30 minutes, which is 6:00 per kilometre, may be running easy at 7:00 or a little more. That is not slow. That is correct." },
      { heading: "Hills break the watch", text: "Pace means very little on a climb. Keep the effort the same and let the number do what it likes. On a steep path 12:00 per kilometre can be hard work, and on the way down 5:00 can feel like nothing." },
      { heading: "Try this for two weeks", list: ["Do every run but one at a pace where you can chat", "Leave the watch under your sleeve", "Finish each run feeling you could turn round and do it again", "Then come to the stairs on Thursday, and be surprised"] },
    ],
    next: [{ to: "/pace-groups/quiz", label: "Take the pace quiz" }, { to: "/pace-groups", label: "Compare the four groups" }],
  },
  {
    slug: "lambs-larks-and-leads",
    title: "Lambs, larks and leads: running in spring",
    topic: "Hills",
    photo: "post-lambs",
    alt: "A sheep in misty grass with more sheep behind",
    author: "callum-iredale",
    minutes: 4,
    intro: "Scotland gives you a right to go almost anywhere on foot. It comes with a condition, which is that you behave. Spring is when it matters most.",
    body: [
      { heading: "The right, and the other half of it", text: "Access rights in Scotland cover most land and inland water, for everyone, as long as you use them responsibly. The Scottish Outdoor Access Code explains what that means. It is short, sensible and free to read." },
      { heading: "Lambing", text: "Ewes in spring are heavy, tired or busy. A running group is a frightening thing to meet at speed. We walk past, we go the long way round if we can, and we never run between a ewe and her lamb." },
      { heading: "Birds on the ground", text: "Skylarks, curlews and others nest in grass and heather, usually from April to July. You will not see the nest. Stay on the path, and keep a dog on a short lead or close at heel." },
      { heading: "Our spring rules", list: ["No dogs on the Pentland run, all year", "Paths only on open grass from April to July", "Gates left exactly as we found them", "If a farmer waves, somebody goes over and says hello"] },
    ],
    next: [{ to: "/code-of-conduct", label: "Read our code of conduct" }, { to: "/routes/pentland-hills", label: "The Pentland route" }],
  },
  {
    slug: "running-downhill",
    title: "Running downhill: loosen up and look ahead",
    topic: "Hills",
    photo: "route-blackford",
    alt: "A stony path runs down through gorse from a rocky top",
    author: "yusuf-rahman",
    minutes: 4,
    intro: "Going up is honest work. Going down is where people get nervous, and nervous runners lean back, slam their heels and fall over anyway.",
    body: [
      { heading: "Lean a little less back", text: "It feels wrong, but keeping your weight over your feet gives your shoes more grip. Leaning away from the hill pushes your heels out from under you, usually in front of witnesses." },
      { heading: "Quick, small steps", text: "Long strides brake. Short ones roll. Aim for a light, fast patter, as if the path were hot. If you hear slapping, shorten again." },
      { heading: "Eyes and arms", text: "Look three or four steps ahead, where you are going and not at the thing you want to avoid. Let your arms go wide and silly. They are there for balance and nobody is filming. Well, Dougie might be." },
      { heading: "Practise somewhere soft", list: ["Find a short grassy slope with a flat run out", "Go down at a jog, walk back up, six times", "Add a little speed only when it feels boring", "Stop while your legs still feel fresh, they will be sore tomorrow anyway"] },
    ],
    next: [{ to: "/runs/corstorphine-woods", label: "Join the woods session" }, { to: "/races/holyrood-hill-dash", label: "A first hill race" }],
  },
  {
    slug: "map-before-battery",
    title: "The map does not run out of battery",
    topic: "Hills",
    photo: "post-map",
    alt: "An old compass on a creased paper map",
    author: "callum-iredale",
    minutes: 5,
    intro: "Phones are wonderful. They are also small, wet and dead by the third summit. Here is the least you need to know to get home without one.",
    body: [
      { heading: "Know the shape of the day", text: "Before you leave, look at the map and say the route out loud in five sentences. Up from the inn, reservoir on the left, big climb, along the ridge, down to the road. If you can say it you can usually run it." },
      { heading: "Set the map", text: "Turn the map so that north on the paper points north on the ground. Everything on your left is now on your left. This one habit solves most arguments." },
      { heading: "Find the next certain thing", text: "Do not navigate to the end. Navigate to the next wall, burn or junction. When you reach it, stop, point at it on the map, and pick the next one." },
      { heading: "What to carry on the Pentlands", list: ["A paper map in a plastic bag", "A compass you have used at least once in daylight", "A whistle, the distress signal is six blasts, then a minute's pause, then again", "A charged phone, kept warm and kept off"] },
    ],
    next: [{ to: "/safety", label: "What to do if it goes wrong" }, { to: "/membership", label: "Navigation day for coached members" }],
  },
  {
    slug: "running-in-the-dark",
    title: "Seven hours of daylight: a winter plan",
    topic: "Weather",
    photo: "post-dark",
    alt: "A lamp lights a curved park path covered in leaves",
    author: "ruaridh-bain",
    minutes: 4,
    intro: "Around the shortest day Edinburgh gets roughly seven hours of light, and you spend them indoors. You can wait for March, or you can buy a head torch.",
    body: [
      { heading: "Light, twice", text: "One light so that you can see, one so that others see you. A head torch for the first, something bright or reflective for the second. On the canal, point the beam at the ground. Cyclists have eyes too." },
      { heading: "Choose the ground", text: "Dark is not the time to explore. Run somewhere you know well in daylight. In frost, pick grass over cobbles and lit paths over shortcuts." },
      { heading: "Company", text: "The trick to winter running is other people. It is much harder to stay on the sofa when Hannah knows which bus you were going to be on." },
      { heading: "The deal we make every December", list: ["One run with others every week", "Dry clothes ready by the door", "Turn round whenever it stops being fun", "In June we get about seventeen and a half hours of light. That is the interest"] },
    ],
    next: [{ to: "/runs/blackford-after-work", label: "Wednesday, with head torches" }, { to: "/runs/leith-easy-miles", label: "Tuesday, flat and friendly" }],
  },
  {
    slug: "breakfast-before-half-seven",
    title: "What to eat before half past seven",
    topic: "Coffee",
    photo: "post-breakfast",
    alt: "Two hands in woollen sleeves hold a steaming cup outdoors",
    author: "hannah-oduya",
    minutes: 3,
    intro: "The Saturday run leaves at 07:30. This raises a question that has divided the club more than any election.",
    body: [
      { heading: "The nothing people", text: "For an easy hour, plenty of people are fine on a glass of water and will eat afterwards. If you feel light headed or grumpy by the second climb, you are not one of them." },
      { heading: "The something small people", text: "Half a banana, a slice of toast, an oatcake with honey. Something plain, about half an hour before. This is most of us." },
      { heading: "The porridge people", text: "Porridge is excellent and takes its time. Give it an hour and a half, or enjoy it twice. For the Pentland run, this is the way." },
      { heading: "And the coffee", list: ["Before, if you always do, and if you have worked out where the toilets are", "After, always, because that is the point", "Bring a few pounds, not a card for a table of fourteen", "Say thank you, push the chairs in, take the mud with you"] },
    ],
    next: [{ to: "/first-run", label: "Book your first run" }, { to: "/kit/winners-mug", label: "The Winner's Mug" }],
  },
];

export const topics = ["Hills", "Weather", "Training", "Coffee"] as const;
