export type Question = { q: string; a: string };

/** The six questions of the home page, in the design's order. */
export const firstQuestions: Question[] = [
  { q: "Do I need to be fast to join a hill running club?", a: "No. The Heather group runs at chat pace and walks the steep parts. Every group has a leader at the back, so nobody finishes alone." },
  { q: "Are the group runs really free?", a: "Your first three are, with any group and on any day. No card and no sign up. If it sticks, membership is £9 a month, or £90 for a year." },
  { q: "What should I wear for hill running in Edinburgh?", a: "Shoes with some grip, layers you can take off, and a light waterproof. The top is colder and windier than the bottom, even in June. Bring gloves more often than feels reasonable." },
  { q: "Where do runs start and how do I find you?", a: "Each run has its own meeting point on its page. On Saturdays, new runners meet at the gate by St Margaret's Loch in Holyrood Park. Look for the heather flag and a group of people stamping their feet." },
  { q: "Can I join if I am coming back from injury?", a: "Yes, once your physio or GP is happy for you to run. Tell the leader on the day, start with Leith Easy Miles, and stop whenever you like. We are runners, not clinicians, so we will not give medical advice." },
  { q: "Do you still run in rain, wind and snow?", a: "Rain, yes. Wind and snow, it depends. The leader looks at the forecast the evening before and may move us to lower ground or call it off. We would rather be bored than rescued." },
];

export const faqGroups: { title: string; id: string; items: Question[] }[] = [
  { title: "Before your first run", id: "first-run", items: firstQuestions },
  {
    title: "On the hill",
    id: "on-the-hill",
    items: [
      { q: "What happens if I cannot keep up?", a: "The group slows down. There is a leader at the back of every group, and we regroup at each junction and each top. If you want to stop early, every route page lists the easy ways out." },
      { q: "Can I bring my dog?", a: "On the canal, the river and the summer promenade runs, yes, on a short lead. Not on the Pentland run, where there are sheep all year, and not where signs ask for no dogs or leads only during the nesting season." },
      { q: "How do I pick a pace group?", a: "Use your easy pace, not your best day. The pace quiz takes about a minute and suggests a group. If it is wrong you can swap at the first wait, and nobody will comment." },
      { q: "Do I need special shoes?", a: "Not for the first few runs. If you keep coming to the hills, trail shoes with deeper grip make wet grass far less exciting. Try them on at a running shop rather than guessing online." },
    ],
  },
  {
    title: "Membership and money",
    id: "membership",
    items: [
      { q: "What do I get for £9 a month?", a: "Every group run, the coached stairs on Thursday, a short weekly plan by email, the eight week race builds, club kit at cost and help with race entries." },
      { q: "How does paying by the year work?", a: "You pay for ten months and get twelve. That is £90 a year for Club and £180 for Club plus Coach." },
      { q: "Can I stop whenever I like?", a: "Monthly membership runs from month to month and you can stop before the next one. Yearly membership lasts the year. The terms page says it in full." },
      { q: "Is there an age limit?", a: "Members are 18 and over. Children over 12 can come to Corstorphine Woods with an adult who runs with them." },
    ],
  },
  {
    title: "Everything else",
    id: "other",
    items: [
      { q: "Can I use the lockers?", a: "There are no lockers. There is a tree, and Dougie. Leave valuables at home and bring a small bag you are happy to run with." },
      { q: "Do you take part in real races?", a: "The races on this site are sample events, made up for this concept. Real hill races in Scotland are listed by scottishathletics and Scottish Hill Runners." },
      { q: "Can my company join as a group?", a: "Yes, up to eight at a time on a Tuesday, so that the river path still has room for everyone else. Write to us first." },
      { q: "Who takes the photos?", a: "Whoever stopped for breath. If you would rather not be in them, tell a leader and we will leave you out." },
    ],
  },
];
