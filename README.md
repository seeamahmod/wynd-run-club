# Wynd Run Club

Website for Wynd Run Club, a concept hill running club in Edinburgh. Built from a Figma landing page and extended to a full site: eight runs, eight routes with elevation profiles you can move along, four pace groups with a quiz, eight races with training builds, a journal and a small club shop.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, GSAP, Lenis and React Router. Every page is pre-rendered to HTML.

## Motion

- We wait at the top: the elevation line in the hero draws, four dots climb it at the pace of their group, stop at the peak until the last one is up, and go down together
- A low bank of haar, the local sea mist, lies in the hero and closing photos and lifts as you scroll
- Photos open like a wynd, a narrow lane between two walls that widens to the whole picture
- On route pages a dot follows your pointer, finger or arrow keys along the profile and shows distance and height
- When `prefers-reduced-motion` is set, all moving effects are turned off

## Pages

`/` · `/runs` · `/runs/:slug` · `/routes` · `/routes/:slug` · `/pace-groups` · `/pace-groups/quiz` · `/pace-groups/:slug` · `/membership` · `/membership/join` · `/races` · `/races/:slug` · `/leaders` · `/leaders/:slug` · `/journal` · `/journal/:slug` · `/kit` · `/kit/:slug` · `/basket` · `/first-run` · `/safety` · `/code-of-conduct` · `/faq` · `/contact` · `/privacy` · `/terms`

## Good to know

- Forms check what you type and then answer on the page. Nothing is sent or stored. The basket lives in the browser's local storage.
- Route numbers are rounded and approximate. The profiles are drawn from the points in `src/data/routes.ts` and are not for navigation.
- The races, people, prices and dates are made up. Facts about places and access were checked in December 2026.
- Texts live in `src/data`, one file per subject. `src/data/seo.ts` lists every URL with its title and description.
- Icons come from [Nucleo](https://nucleoapp.com).
- Photos come from the Figma design and from [Lummi](https://www.lummi.ai) (Nicolas Mariotti, Atelier Aji, Milan Bundalo).

## Scripts

```bash
npm install
npm run dev
npm run build
npm run optimize:images  # 640px copies and the size list for the photos
```

## License

MIT © 2026 Seeam Ahmod
