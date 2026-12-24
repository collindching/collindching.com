import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { topicIds } from "./data/topics";

// Every .md file in src/content/posts becomes a post.
// This folder doubles as an Obsidian vault folder: write notes in Obsidian,
// commit to git when a note is ready to publish.
const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    topic: z.enum(topicIds).default("building"), // its section on /notes
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Every .md file in src/content/studies becomes a First 100 study.
// The filename is the web address: erebor.md -> /first-100/erebor
const studies = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/studies" }),
  schema: z.object({
    title: z.string(), // the result and the strategy: "How X got Y by Z"
    company: z.string(),
    url: z.string().url().optional(),
    date: z.coerce.date(),
    // How they got customers. These become the filters on /first-100.
    channel: z.enum([
      "Posting online",
      "In person",
      "People they knew",
      "Word of mouth",
      "Good timing",
      "Bought them",
    ]),
    industry: z.string(),
    about: z.string(), // what the company is, shown under the title
    idea: z.string(), // the one idea, in a short sentence
    ideaDetail: z.string(), // the proof behind it
    facts: z.array(z.object({ label: z.string(), value: z.string() })).max(3),
    use: z.array(z.object({ lead: z.string(), body: z.string() })),
    notes: z.array(z.string()).default([]), // caveats, shown in the margin
    draft: z.boolean().default(false),
  }),
});

// Every .md file in src/content/strategies becomes a distribution strategy.
// The filename is the web address: surround-sound.md -> /distribution/surround-sound
// Files that start with _ are skipped, so _template.md never shows.
const strategies = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/strategies" }),
  schema: z.object({
    name: z.string(), // one short term, like "Surround sound"
    title: z.string(),
    from: z.string(), // who it comes from
    sellsTo: z.enum(["businesses", "consumers", "both"]), // the company in the example
    part: z.string(), // the part of go-to-market it covers, like "Pricing"
    date: z.coerce.date(),
    order: z.number(), // its place on /distribution
    summary: z.string(), // one sentence on what it does, for lists
    about: z.string(), // shown under the title
    idea: z.string(), // the one idea, in a short sentence
    ideaDetail: z.string(),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).max(3),
    notes: z.array(z.string()).default([]), // caveats, shown in the margin
    sources: z.array(z.object({ label: z.string(), url: z.string().url().optional() })).min(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, studies, strategies };
