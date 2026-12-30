import sizes from "./photo-sizes.json";

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });

export type PhotoName = keyof typeof sizes;

export const photo = (name: PhotoName) => {
  const [width, height] = sizes[name];
  const full = files[`../assets/img/${name}.webp`];
  return { full, small: files[`../assets/img/${name}-640.webp`] ?? full, width, height };
};

/** Photos whose main object sits away from the middle and would be cut by a narrow or low frame. */
export const focus: Partial<Record<PhotoName, string>> = {
  hero: "20% 50%",
  summit: "78% 25%",
  coffee: "50% 20%",
  "saturday-hills": "42% 50%",
  "old-town-stairs": "35% 50%",
  "leith-easy-miles": "60% 50%",
  "run-blackford": "60% 25%",
  "run-portobello": "50% 10%",
  "run-corstorphine": "45% 20%",
  "leader-ailsa": "55% 15%",
  "leader-callum": "58% 5%",
  "leader-dougie": "50% 0%",
  "leader-hannah": "55% 0%",
  "leader-moira": "50% 0%",
  "leader-morven": "50% 0%",
  "leader-ruaridh": "50% 0%",
  "leader-yusuf": "50% 10%",
  "post-pace": "50% 0%",
  "post-lambs": "25% 60%",
  "post-uphill": "35% 30%",
  "route-blackford": "50% 30%",
  "route-portobello": "50% 65%",
  "post-dark": "50% 60%",
};
