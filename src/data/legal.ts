export type LegalPage = { path: string; title: string; intro: string; sections: { title: string; text: string[] }[] };

export const legalPages: LegalPage[] = [
  {
    path: "/privacy",
    title: "Privacy",
    intro: "The short version: this website does not collect anything about you. The long version is not much longer.",
    sections: [
      { title: "What this is", text: ["Wynd Run Club is a concept website. The club, its members, leaders, runs and races are made up. There is no company behind it that could receive your data."] },
      { title: "Forms", text: ["The booking, membership, basket and contact forms check what you type inside your own browser and then answer on the page. Nothing you write is sent anywhere or stored on a server. Please use made up details if you are only trying things out."] },
      { title: "What stays in your browser", text: ["The club kit basket is saved in your browser's local storage so that it survives a reload. It holds item names, sizes and quantities, no personal details. Empty the basket, or clear the site data in your browser, and it is gone."] },
      { title: "Cookies and tracking", text: ["There are no cookies, no analytics, no advertising and no fonts or scripts loaded from other companies. The company that hosts the website may keep short technical logs, such as IP addresses, to keep the service running and safe."] },
      { title: "If the club were real", text: ["A real club would need to name a data controller, say why it holds each detail, how long it keeps it and who sees it, and explain your rights under the UK GDPR, such as seeing, correcting and deleting your data. In the UK you can also complain to the Information Commissioner's Office."] },
    ],
  },
  {
    path: "/terms",
    title: "Terms",
    intro: "Written in plain words, for a club that exists only on this website.",
    sections: [
      { title: "A concept, first of all", text: ["Everything here is sample content: prices, places left, dates, ratings, races and people. You cannot buy, book or join anything, and no contract is made by using a form."] },
      { title: "How membership is described", text: ["Three free runs, then £9 or £18 a month, or ten months' price for a full year. Monthly membership would run month by month. Yearly membership would run for twelve months from the day it starts."] },
      { title: "Running is at your own risk", text: ["Route pages give rounded, approximate distances, heights and climbs. They are not a navigation aid. Paths close, weather changes and signs on the ground always win over anything written here. Check conditions yourself and carry what you need."] },
      { title: "Not medical advice", text: ["Training plans and articles are general reading. If you are injured, unwell, pregnant or new to exercise after a long break, ask a GP or physiotherapist before you start."] },
      { title: "Names and links", text: ["Places such as Holyrood Park and the Pentland Hills are real. The club has no connection with the bodies that look after them, or with any cafe, bus company or athletics organisation mentioned."] },
      { title: "Design and code", text: ["The website was designed and developed by ZynexLab. The code is open source under the MIT licence. Photos keep the licence of their source."] },
    ],
  },
];
