import { getCollection, type CollectionEntry } from "astro:content";

export type Study = CollectionEntry<"studies">;
export type Strategy = CollectionEntry<"strategies">;

/** Newest first. Same-day studies sort by name so the order never shifts. */
export async function getStudies(): Promise<Study[]> {
  return (await getCollection("studies", ({ data }) => !data.draft)).sort(
    (a, b) =>
      b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id),
  );
}

/** In the order set on each strategy. */
export async function getStrategies(): Promise<Strategy[]> {
  return (await getCollection("strategies", ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id),
  );
}

/** The two labels on each strategy, like "Sells to businesses · Pricing". */
export const strategyLabels = ({ data }: Strategy) =>
  `Sells to ${data.sellsTo === "both" ? "businesses and consumers" : data.sellsTo} · ${data.part}`;

export async function getPosts() {
  return (await getCollection("posts", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

// Tools are pages, not Markdown, so they're listed here.
const tools = [
  {
    title: "Market Map: see how the U.S. stock market is moving",
    href: "/tools/market-map",
    date: new Date("2026-09-22"),
  },
];

/** Everything on the site in one list, newest first. */
export async function getEverything() {
  const studies = (await getStudies()).map((s) => ({
    type: "First 100",
    title: s.data.title,
    href: `/first-100/${s.id}`,
    date: s.data.date,
  }));
  const posts = (await getPosts()).map((p) => ({
    type: "Notes",
    title: p.data.title,
    href: `/writing/${p.id}`,
    date: p.data.pubDate,
  }));
  const strategies = (await getStrategies()).map((s) => ({
    type: "Strategy",
    title: s.data.title,
    href: `/distribution/${s.id}`,
    date: s.data.date,
  }));
  return [
    ...studies,
    ...strategies,
    ...posts,
    ...tools.map((t) => ({ type: "Tool", ...t })),
  ].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

// Dates in frontmatter are midnight UTC, so format in UTC or they slip a day.
export const longDate = (d: Date) =>
  d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
export const shortDate = (d: Date) =>
  d.toISOString().slice(0, 10).replaceAll("-", ".");

export const minutes = (text = "") =>
  Math.max(1, Math.ceil(text.split(/\s+/).length / 220));
