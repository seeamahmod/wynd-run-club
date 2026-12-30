import { faqGroups, firstQuestions, type Question } from "./faq";
import { groups } from "./groups";
import { articles } from "./journal";
import { kitItems } from "./kit";
import { leaders } from "./leaders";
import { races } from "./races";
import { routes } from "./routes";
import { runs } from "./runs";
import { paths } from "./types";

export const site = {
  name: "Wynd Run Club",
  lang: "en-GB",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_GB",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique topic, main keyword first. The site name is added in front, 30 to 60 characters together. */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects (FAQPage, Article, Service). Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const context = "https://schema.org";

const itemList = (name: string, items: readonly { name: string }[]) => ({
  "@context": context,
  "@type": "ItemList",
  name,
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name })),
});

const questions = (items: readonly Question[]) => ({
  "@context": context,
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
});

/** Title and description of every detail page, by slug. */
type Texts = Record<string, [title: string, description: string]>;

const runText: Texts = {
  "saturday-hills": ["Saturday Hills, Arthur's Seat run", "All four pace groups run Arthur's Seat together on Saturday at 07:30: 8.4 km from Dunsapie Loch, one summit, one wait at the top and a long coffee after."],
  "leith-easy-miles": ["Leith Easy Miles, a beginner run", "An easy Tuesday evening run beside the Water of Leith: 6 flat kilometres from Stockbridge to The Shore at 6:45 per km. A good first run with the club."],
  "old-town-stairs": ["Old Town Stairs, Thursday session", "Fourteen staircases between the Royal Mile and Calton Hill, with a coach and an easy jog in between. Edinburgh hill training on Thursdays at 06:30."],
  "pentland-long-run": ["Pentland Long Run, 18 km on Sunday", "A Sunday trail run of 18 km from Flotterstone to Scald Law and back along the Pentland tops, with about 620 m of climbing, a kit check and a car share."],
  "blackford-after-work": ["Blackford Hill run on Wednesday", "Leave work, climb Blackford Hill, watch the city lights come on. A 7 km Wednesday evening hill run in Edinburgh with a shorter loop and head torches."],
  "canal-at-dawn": ["Canal at Dawn, easy Friday run", "Eight flat, very easy kilometres on the Union Canal towpath from Lochrin Basin to the Slateford Aqueduct and back. Fridays at 06:30, done by breakfast."],
  "corstorphine-woods": ["Corstorphine Woods, first trail run", "A monthly introduction to trail running on Corstorphine Hill: 6.5 km of roots, mud and wooded paths, taught slowly on the last Sunday at 10:00."],
  "portobello-sunrise": ["Portobello Sunrise, a summer run", "Three early mornings each summer: 6 flat kilometres on Portobello promenade at 05:30, then a swim or a blanket. Dogs on short leads are welcome."],
};

const routeText: Texts = {
  "arthurs-seat": ["Arthur's Seat running route, 8.4 km", "An 8.4 km loop round Holyrood Park and up Arthur's Seat with an interactive elevation profile, start point, escape points and notes on closed paths."],
  "calton-hill": ["Calton Hill and Old Town stairs route", "A 5 km zigzag through the closes of Edinburgh's Royal Mile, finishing on Calton Hill. See every climb on the profile, where to start and how to cut it short."],
  "water-of-leith": ["Water of Leith running route, 6 km", "Follow the Water of Leith from Stockbridge to The Shore: 6 km, one way, gently downhill. Profile, landmarks, places to stop early and the bus back."],
  "blackford-hill": ["Blackford Hill and Braids run, 7 km", "A 7 km loop over Blackford Hill, through the Hermitage of Braid and across the Braid Hills, with about 250 m of climbing and two easy ways to shorten it."],
  "pentland-hills": ["Pentland Hills run to Scald Law, 18 km", "Eighteen kilometres from Flotterstone by Glencorse and Loganlea to Scald Law, 579 m, then home over Carnethy and Turnhouse Hill. Profile and escape points."],
  "corstorphine-hill": ["Corstorphine Hill trail route, 6.5 km", "A wooded 6.5 km figure of eight on Corstorphine Hill in west Edinburgh, past the tower twice. Elevation profile, start point and gentle trail advice."],
  "union-canal": ["Union Canal running route, 8 km", "The flattest run in Edinburgh: 8 km out and back on the Union Canal towpath from Lochrin Basin to the Slateford Aqueduct, with herons and low bridges."],
  portobello: ["Portobello promenade run, 6 km", "Six flat kilometres along Portobello promenade from Seafield to Joppa and back, with the Forth beside you. Where to start, where to stop, what to expect."],
};

const groupText: Texts = {
  heather: ["Heather, the 6:45 per km group", "Heather is our beginner friendly pace group: 6:45 per km, 5 to 8 km, walking on the steep parts and a leader at the back so that nobody finishes alone."],
  thistle: ["Thistle, the 5:50 per km group", "Thistle runs 8 to 12 km at 5:50 per km and takes most hills in one go. For people who run two or three times a week and want hills to feel friendlier."],
  granite: ["Granite, the 5:00 per km group", "Granite trains with a race in mind: 10 to 16 km at 5:00 per km, stairs on Thursday, the Pentlands on Sunday and a coach who reads your splits."],
  ridge: ["Ridge, the 4:20 per km group", "Ridge is the fast, small group for long days on rough ground: 14 to 22 km at 4:20 per km, own map and kit, and it still waits at the top."],
};

const raceText: Texts = {
  "pentland-skyline-taster": ["Pentland Skyline Taster training", "An eight week build for a sample 16 km winter hill race in the Pentlands with 900 m of climbing: long runs, hill sessions and a full kit list."],
  "holyrood-hill-dash": ["Holyrood Hill Dash, first hill race", "Eight gentle weeks towards a sample 6 km hill race in Holyrood Park. Short climbs, walk breaks and descending practice for a first hill race."],
  "leith-harbour-10k": ["Leith Harbour 10K training plan", "A flat, sample 10 km race at The Shore in Leith and the eight week plan for it, from 400 m repeats to kilometres at the pace you hope to hold."],
  "forth-coast-relay": ["Forth Coast Relay, a team of four", "Four runners, 42 km of coast from Edinburgh to North Berwick. How a mixed pace relay team trains for eight weeks for this sample club event."],
  "braids-midsummer-loop": ["Braids Midsummer Loop training", "A sample 9 km evening hill race over Blackford and the Braids in June, with an eight week build around the Wednesday loop and grass descents."],
  "corstorphine-tower-trot": ["Corstorphine Tower Trot, 5 km trail", "The friendliest sample race on our calendar: 5 km in the woods of Corstorphine Hill, with a run and walk plan of eight weeks for a very first race."],
  "lammermuir-round": ["Lammermuir Round, 21 km hill race", "Half marathon distance on open heather moor. An eight week build for this sample Lammermuir Hills race, with long runs, map practice and kit."],
  "hogmanay-hill-mile": ["Hogmanay Hill Mile in fancy dress", "One uphill mile on Calton Hill at noon on 31 December, costume encouraged. The least serious eight week training plan in Edinburgh, sample event."],
};

const leaderText: Texts = {
  "ailsa-grant": ["Ailsa Grant, captain and founder", "Ailsa started the club in 2017 with one poster. She leads the Heather group up Arthur's Seat on Saturdays and answers most of the messages herself."],
  "ruaridh-bain": ["Ruaridh Bain, leader of Thistle", "Ruaridh plans our routes, always with a way to cut them short, and leads the Wednesday evening hill run on Blackford Hill with two flasks of tea."],
  "morven-kerr": ["Morven Kerr, coach of Granite", "Morven writes four line training plans, coaches the Thursday stairs in Edinburgh's Old Town and tells most people to slow down on their easy days."],
  "callum-iredale": ["Callum Iredale, leader of Ridge", "Callum leads the Sunday long run in the Pentlands and the spring navigation day. He checks every bag and has probably brought your spare gloves."],
  "moira-sneddon": ["Moira Sneddon, relay organiser", "Moira took up running at 61 and now runs the relay teams and the summer sunrise mornings in Portobello, followed by a swim she calls awake."],
  "dougie-laing": ["Dougie Laing, Friday canal leader", "One of the first two members, Dougie leads the very easy Friday dawn run on the Union Canal. He is tall, and the bridges are low."],
  "yusuf-rahman": ["Yusuf Rahman, trail and strength", "Yusuf teaches first trail runs in Corstorphine Woods and the Monday strength class, with a lot of attention for ankles and none for speed."],
  "hannah-oduya": ["Hannah Oduya, beginners' leader", "Hannah joined as a complete beginner and now leads Leith Easy Miles on Tuesdays. She keeps the pace honest by talking all the way."],
};

const articleText: Texts = {
  "how-to-walk-uphill": ["How to walk uphill on a hill run", "Walking is a gear, not a failure. When to change down on a climb, how to do it well and why hill racers walk the steep parts too. By Ailsa Grant."],
  "haar-explained": ["What is haar? Edinburgh's sea fog", "What haar is, when it comes in from the North Sea, why it can be glorious from a hilltop and what our run leaders change when it rolls into Edinburgh."],
  "find-your-easy-pace": ["How to find your easy running pace", "Your easy pace is probably slower than you think. The talk test, what the numbers look like next to your 5K pace, and a two week experiment to try."],
  "lambs-larks-and-leads": ["Running in spring: lambs and birds", "Lambing sheep, ground nesting birds and dogs: how to run in the Scottish hills in spring under the Outdoor Access Code, with our own simple rules."],
  "running-downhill": ["How to run downhill with less fear", "Lean a little less back, take quick small steps and look ahead. Simple downhill running technique and a safe grass session to practise it."],
  "map-before-battery": ["Map and compass basics for runners", "The least you need to know to get home without a phone: say the route out loud, set the map, run to the next certain thing, and what to carry."],
  "running-in-the-dark": ["Running in winter with 7 hours of light", "How to keep running through an Edinburgh December: two lights, familiar ground, company, and a small deal with yourself until the evenings return."],
  "breakfast-before-half-seven": ["What to eat before an early run", "Nothing, something small or porridge? What works before a 07:30 hill run, how long to leave between breakfast and running, and when to have the coffee."],
};

const kitText: Texts = {
  "heather-cap": ["Heather Cap, plum running cap", "A plum cotton cap with a curved peak and an adjustable strap, in the club colour. £14 for members at cost, sample product from our concept shop."],
  "summit-shell": ["Summit Shell, light windproof", "A light khaki windproof with a high collar for the wait at the top of the hill. It packs into its own pocket. £42 at cost, a sample club product."],
  "coffee-tee": ["Coffee Tee, plain white cotton", "The dry T-shirt you change into after the run: heavy white cotton, regular fit and no logo, because we could not agree on one. £16 at cost."],
  "bobble-hat": ["Bobble Hat in oatmeal knit", "A thick ribbed bobble hat with a deep cuff that stays on in Edinburgh wind. Oatmeal knit, one size, £12 at cost. A sample club kit product."],
  "wool-gloves": ["Grey Wool Gloves for cold starts", "Simple grey knitted gloves for early winter runs, thin enough for a pocket by the second hill. Two sizes, £9 at cost. A sample club kit product."],
  "grey-fleece": ["Ridge Fleece, charcoal zip layer", "A close fitting charcoal fleece with a high neck and a zipped chest pocket for a phone, for kit checks and car shares. £38 at cost, sample product."],
  "hill-bottle": ["Hill Bottle, 500 ml steel flask", "A double walled steel bottle in clay brown with a carry loop. Keeps tea hot until the top of Scald Law. £15 at cost, a sample club kit product."],
  "winners-mug": ["Winner's Mug, white stoneware", "The white mug we give to the winner of the Hogmanay Hill Mile, for sale to everybody else. Dishwasher safe, £8 at cost. A sample club product."],
  "wet-kit-tote": ["Wet Kit Tote, brown cotton bag", "A stout brown cotton tote for muddy shoes on the way home and rolls on the way there, not at the same time. £7 at cost. A sample club product."],
};

const details = <T extends { slug: string }>(items: readonly T[], texts: Texts, path: (slug: string) => string, jsonLd?: (item: T) => object[]): PageMeta[] =>
  items.map((item) => ({ path: path(item.slug), title: texts[item.slug][0], description: texts[item.slug][1], jsonLd: jsonLd?.(item) }));

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  {
    path: "/",
    title: "Edinburgh hill running club",
    description: "A hill running club in Edinburgh for every pace. Free first runs on Arthur's Seat, the Water of Leith and the Pentlands, four groups and one rule: we wait.",
    jsonLd: [questions(firstQuestions)],
  },
  { path: "/runs", title: "Group runs in Edinburgh, every week", description: "Six weekly group runs in Edinburgh on road, trail and hills, plus a monthly woodland run and summer sunrise mornings. Your first three are free.", jsonLd: [itemList("Group runs", runs)] },
  ...details(runs, runText, paths.run),
  { path: "/routes", title: "Edinburgh running routes", description: "Eight running routes in and around Edinburgh, from the flat Union Canal to the Pentland tops, each with distance, climb and an elevation profile.", jsonLd: [itemList("Running routes in Edinburgh", routes)] },
  ...details(routes, routeText, paths.route),
  { path: "/pace-groups", title: "Running pace groups compared", description: "Four pace groups from 6:45 to 4:20 per kilometre, each with its own leader. Compare distance and finish times, and find the one where you can still talk.", jsonLd: [itemList("Pace groups", groups)] },
  { path: "/pace-groups/quiz", title: "Which pace group fits you? Quiz", description: "Four short questions about how long, how often and how hilly you run. The pace quiz suggests a group in about a minute, and you can change your mind." },
  ...details(groups, groupText, paths.group),
  { path: "/membership", title: "Membership and prices", description: "Three free runs, then £9 a month for the club or £18 with a coach. Pay by the year and get two months free. Compare what each plan includes.", jsonLd: [questions(faqGroups.find((g) => g.id === "membership")!.items)] },
  { path: "/membership/join", title: "Join the running club", description: "Choose Club or Club plus Coach, by the month or by the year, pick a pace group and see what it would cost. A demo form without any payment." },
  { path: "/races", title: "Race calendar and training builds", description: "Eight sample races near Edinburgh from one mile to 42 km in a relay, each with an eight week training build, a kit list and a leader to run it with.", jsonLd: [itemList("Race calendar", races)] },
  ...details(races, raceText, paths.race),
  { path: "/leaders", title: "Meet the run leaders", description: "Eight volunteers lead our Edinburgh runs, from the captain who started with one poster to the man who knows every low bridge on the canal.", jsonLd: [itemList("Run leaders", leaders)] },
  ...details(leaders, leaderText, paths.leader),
  { path: "/journal", title: "Journal on hills and weather", description: "Short, practical articles on hill running in Edinburgh: walking uphill, haar, easy pace, spring lambs, descending, maps, winter light and breakfast.", jsonLd: [itemList("Journal", articles.map((a) => ({ name: a.title })))] },
  ...details(articles, articleText, paths.article, (a) => [
    { "@context": context, "@type": "Article", headline: a.title, description: articleText[a.slug][1], inLanguage: site.lang, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name } },
  ]),
  { path: "/kit", title: "Club kit at cost price", description: "Nine pieces of plain club kit at cost: cap, windproof, T-shirt, hat, gloves, fleece, bottle, mug and tote. A sample shop with a working basket.", jsonLd: [itemList("Club kit", kitItems)] },
  ...details(kitItems, kitText, paths.kit),
  { path: "/basket", title: "Your kit basket", description: "The club kit you have put aside. Change sizes and quantities, see the total and pick it up after a Saturday run. Nothing can be ordered or paid for.", noindex: true },
  { path: "/first-run", title: "Book your first free run", description: "Pick a run, a date and a pace group for your first free run with us in Edinburgh. No fee and no card, and somebody will be looking out for you." },
  { path: "/safety", title: "Hill safety and weather", description: "How we decide whether a run goes ahead, what to carry in town, on city hills and in the Pentlands, and what to do when something goes wrong." },
  { path: "/code-of-conduct", title: "Code of conduct for runners", description: "Eight plain rules for everyone who runs with us: wait at the top, stay with the last runner, share the path and leave the hill as you found it." },
  { path: "/faq", title: "Questions about running with us", description: "Do I need to be fast, are runs really free, what do I wear, can I bring a dog? Straight answers about first runs, hills, membership and money.", jsonLd: [questions(faqGroups.flatMap((g) => g.items))] },
  { path: "/contact", title: "Contact and meeting point", description: "Write to the club captain, find our Saturday meeting point by St Margaret's Loch in Holyrood Park, or see where we would share our photos and films." },
  { path: "/privacy", title: "Privacy in plain words", description: "This concept website has no cookies, no tracking and forms that send nothing. What stays in your browser, and what a real running club would owe you." },
  { path: "/terms", title: "Terms of a made up club", description: "Everything here is sample content: prices, dates, races and people. How membership is described, running at your own risk, and who built the website." },
];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved. Go back to the start of the Wynd Run Club website, or look at the weekly runs, the routes and the pace groups.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
