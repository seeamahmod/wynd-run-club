import type { PhotoName } from "./photos";

export type KitItem = {
  slug: string;
  name: string;
  price: number;
  photo: PhotoName;
  alt: string;
  kind: "Wear" | "Carry";
  sizes: string[];
  line: string;
  about: string;
  facts: string[];
  goodFor: string;
};

const clothes = ["XS", "S", "M", "L", "XL"];
const one = ["One size"];

export const kitItems: KitItem[] = [
  {
    slug: "heather-cap",
    name: "Heather Cap",
    price: 14,
    photo: "kit-cap",
    alt: "A hand holds up a plum coloured cap",
    kind: "Wear",
    sizes: one,
    line: "The club colour, on the club head.",
    about: "Six panels, a curved peak and a strap at the back that takes a ponytail. It keeps rain out of your eyes, which in Edinburgh is the same as keeping sun out of them, only more often.",
    facts: ["Plum cotton twill", "Adjustable strap", "Wash by hand, dry on a bottle"],
    goodFor: "Team races, bad hair, drizzle",
  },
  {
    slug: "summit-shell",
    name: "Summit Shell",
    price: 42,
    photo: "kit-shell",
    alt: "A light khaki jacket laid flat",
    kind: "Wear",
    sizes: clothes,
    line: "For the wait at the top.",
    about: "A light windproof with a high collar and elastic at the wrists and hem. It is made for standing still on a summit while somebody ties a shoelace. It is windproof, not waterproof, so it does not replace your hill jacket.",
    facts: ["Khaki, windproof", "Packs into its own pocket", "Full zip, two hand pockets"],
    goodFor: "Summits, bus stops, cold mornings",
  },
  {
    slug: "coffee-tee",
    name: "Coffee Tee",
    price: 16,
    photo: "kit-tee",
    alt: "A plain white T-shirt on a grey background",
    kind: "Wear",
    sizes: clothes,
    line: "The dry one you change into.",
    about: "A plain, heavy cotton T-shirt for after the run. There is no logo, because we could not agree on where it should go, and the discussion went on for longer than the Pentland Long Run.",
    facts: ["White cotton jersey", "Regular fit", "Not for running in, cotton holds sweat"],
    goodFor: "The hour after",
  },
  {
    slug: "bobble-hat",
    name: "Bobble Hat",
    price: 12,
    photo: "kit-hat",
    alt: "A cream knitted hat with a pompom on a stack of folded knitwear",
    kind: "Wear",
    sizes: one,
    line: "Keeps your ears. You will want them.",
    about: "A thick ribbed hat in oatmeal with a bobble that serves no purpose and is the reason everybody buys it. Deep turn up, so it stays on in wind.",
    facts: ["Soft knit, oatmeal", "Deep folded cuff", "Hand wash, dry flat"],
    goodFor: "October to May, and July",
  },
  {
    slug: "wool-gloves",
    name: "Grey Wool Gloves",
    price: 9,
    photo: "kit-gloves",
    alt: "Grey knitted gloves beside a steaming cup on a bench",
    kind: "Wear",
    sizes: ["S/M", "L/XL"],
    line: "Two of them, to begin with.",
    about: "Simple knitted gloves, warm enough for a winter start and thin enough to stuff in a pocket by the second hill. Buy them in pairs, lose them one at a time.",
    facts: ["Grey wool blend", "Ribbed cuff", "Cool wash"],
    goodFor: "Any run before 08:00",
  },
  {
    slug: "grey-fleece",
    name: "Ridge Fleece",
    price: 38,
    photo: "kit-fleece",
    alt: "A dark grey zipped fleece jacket laid on a patterned surface",
    kind: "Wear",
    sizes: clothes,
    line: "The layer you forgot to bring.",
    about: "A close fitting fleece with a high neck, a chest pocket for a phone and two zipped hand pockets. Callum has been wearing the same one since the first order and will not discuss replacing it.",
    facts: ["Charcoal knit fleece", "Zipped chest pocket", "Machine wash, no softener"],
    goodFor: "Car shares, kit checks, cold offices",
  },
  {
    slug: "hill-bottle",
    name: "Hill Bottle",
    price: 15,
    photo: "kit-bottle",
    alt: "A tall steel bottle in soft brown with a carry loop",
    kind: "Carry",
    sizes: ["500 ml"],
    line: "Hot tea at 579 metres.",
    about: "A steel bottle with a carry loop. It keeps tea hot for a morning and survives being dropped, which we know because Dougie tested it, more than once.",
    facts: ["Double walled steel, clay colour", "Screw top with loop", "Hand wash"],
    goodFor: "Pentlands, canals, desks",
  },
  {
    slug: "winners-mug",
    name: "Winner's Mug",
    price: 8,
    photo: "kit-mug",
    alt: "A white mug in warm window light",
    kind: "Carry",
    sizes: one,
    line: "The Hogmanay trophy, but you can buy it.",
    about: "The same white mug we give to the winner of the Hogmanay Hill Mile. Buying one is considerably easier, and the tea tastes the same. We checked.",
    facts: ["White stoneware", "Holds a proper amount", "Dishwasher safe"],
    goodFor: "Bragging, quietly",
  },
  {
    slug: "wet-kit-tote",
    name: "Wet Kit Tote",
    price: 7,
    photo: "kit-tote",
    alt: "A small brown cotton tote bag",
    kind: "Carry",
    sizes: one,
    line: "For things that should not touch other things.",
    about: "A stout cotton bag for muddy shoes on the way home and bread rolls on the way there. Not at the same time.",
    facts: ["Brown cotton canvas", "Short handles", "Turn inside out and wash hot"],
    goodFor: "The bus back from Leith",
  },
];

export const pounds = (n: number) => `£${n}`;
