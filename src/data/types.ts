/** Path helpers in one place, so a changed address changes everywhere. */
export const paths = {
  run: (slug: string) => `/runs/${slug}`,
  route: (slug: string) => `/routes/${slug}`,
  group: (slug: string) => `/pace-groups/${slug}`,
  race: (slug: string) => `/races/${slug}`,
  leader: (slug: string) => `/leaders/${slug}`,
  article: (slug: string) => `/journal/${slug}`,
  kit: (slug: string) => `/kit/${slug}`,
  book: (run?: string) => (run ? `/first-run?run=${run}` : "/first-run"),
};

export const bySlug = <T extends { slug: string }>(items: readonly T[], slug: string | undefined) => items.find((item) => item.slug === slug);

/** The items before and after this one, running round at the ends. */
export function neighbours<T extends { slug: string }>(items: readonly T[], slug: string) {
  const i = items.findIndex((item) => item.slug === slug);
  return { previous: items[(i - 1 + items.length) % items.length], next: items[(i + 1) % items.length] };
}
