import type { APIRoute } from "astro";
import { SITE_TITLE, SITE_DESCRIPTION, SITE_URL } from "../consts";
import { getPosts, getStrategies, getStudies } from "../lib/content";

const escape = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const GET: APIRoute = async () => {
  const entries = [
    ...(await getPosts()).map((p) => ({
      title: p.data.title,
      description: p.data.description,
      url: `${SITE_URL}/writing/${p.id}/`,
      date: p.data.pubDate,
    })),
    ...(await getStudies()).map((s) => ({
      title: s.data.title,
      description: `${s.data.idea} ${s.data.ideaDetail}`,
      url: `${SITE_URL}/first-100/${s.id}/`,
      date: s.data.date,
    })),
    ...(await getStrategies()).map((s) => ({
      title: s.data.title,
      description: s.data.summary,
      url: `${SITE_URL}/distribution/${s.id}/`,
      date: s.data.date,
    })),
  ].sort((a, b) => b.date.valueOf() - a.date.valueOf());

  const items = entries
    .map(
      (e) => `    <item>
      <title>${escape(e.title)}</title>
      <link>${e.url}</link>
      <guid>${e.url}</guid>
      <description>${escape(e.description)}</description>
      <pubDate>${e.date.toUTCString()}</pubDate>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(SITE_TITLE)}</title>
    <link>${SITE_URL}/</link>
    <description>${escape(SITE_DESCRIPTION)}</description>
    <language>en-us</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
