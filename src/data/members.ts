import type { Tone } from "./leaders";

export type Quote = { quote: string; text: string; name: string; initials: string; tone: Tone; since: string };

export const quotes: Quote[] = [
  { quote: "I came for the hills. I stayed for the people.", text: "Moved from Glasgow knowing nobody. Two years later the Heather group were at my wedding.", name: "Eilidh Fraser", initials: "EF", tone: "heather", since: "Member since 2022 · Heather" },
  { quote: "Granite turned a 2:05 half into 1:48.", text: "Hill repeats on Thursday, long runs on Sunday, and a leader who actually reads my splits.", name: "Tomasz Ostrowski", initials: "TO", tone: "sand", since: "Member since 2021 · Granite" },
  { quote: "Nobody has ever left me at the top.", text: "I walk the steep bits. Someone always walks with me, then we run down together.", name: "Priya Nair", initials: "PN", tone: "moss", since: "Member since 2024 · Heather" },
  { quote: "I thought I hated running. I hated running alone.", text: "Tuesdays by the river did it. I still do not own a watch and nobody has asked why.", name: "Gregor Mackie", initials: "GM", tone: "stone", since: "Member since 2023 · Thistle" },
  { quote: "My first hill race was last place and a hug.", text: "They had saved me a roll. It was cold by then and it was the best roll of my life.", name: "Sadia Khan", initials: "SK", tone: "heather", since: "Member since 2024 · Heather" },
  { quote: "The plan is four lines long and it works.", text: "I had been following one with forty. Morven crossed most of it out with a pencil.", name: "Fergus Weir", initials: "FW", tone: "sand", since: "Member since 2020 · Granite" },
  { quote: "Six in the morning is a place, not a time.", text: "On the canal in winter it belongs to us, two swans and a man with a very old dog.", name: "Ines Carvalho", initials: "IC", tone: "moss", since: "Member since 2022 · Thistle" },
  { quote: "They checked my bag. I had packed a banana.", text: "Callum lent me gloves, a map and a jacket. I have all three now, and still the banana.", name: "Rory Dunbar", initials: "RD", tone: "stone", since: "Member since 2021 · Ridge" },
  { quote: "I am 58 and I have just bought spikes.", text: "My knees and I have come to an arrangement. The Wednesday hill is part of it.", name: "Catriona Moffat", initials: "CM", tone: "heather", since: "Member since 2019 · Thistle" },
];
