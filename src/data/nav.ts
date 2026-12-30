export const mainNav = [
  { to: "/runs", label: "Runs" },
  { to: "/routes", label: "Routes" },
  { to: "/pace-groups", label: "Pace groups" },
  { to: "/membership", label: "Membership" },
  { to: "/journal", label: "Journal" },
] as const;

export const moreNav = [
  { to: "/races", label: "Race calendar" },
  { to: "/leaders", label: "Leaders" },
  { to: "/kit", label: "Club kit" },
  { to: "/safety", label: "Hill safety" },
  { to: "/faq", label: "Questions" },
  { to: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  {
    title: "Club",
    links: [
      { to: "/runs", label: "Weekly runs" },
      { to: "/routes", label: "Routes" },
      { to: "/pace-groups", label: "Pace groups" },
      { to: "/races", label: "Race calendar" },
    ],
  },
  {
    title: "Members",
    links: [
      { to: "/membership", label: "Membership" },
      { to: "/kit", label: "Club kit" },
      { to: "/journal", label: "Journal" },
      { to: "/code-of-conduct", label: "Code of conduct" },
    ],
  },
  {
    title: "Find us",
    links: [
      { to: "/contact#find-us", label: "Holyrood Park gate" },
      { to: "/runs/saturday-hills", label: "Saturdays 07:30" },
      { to: "/contact#find-us", label: "Edinburgh EH8" },
    ],
  },
] as const;

export const socials = ["Instagram", "Strava", "YouTube"] as const;
export const email = "hello@wyndrun.club";
export const phone = "+44 131 496 0728";
