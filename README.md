# Collin's site

How companies find their first customers: studies, the ideas worth keeping from
them, and my own writing. Built with Astro.

## Develop

```sh
npm install
npm run dev      # local dev server at localhost:4321
npm run build    # production build to ./dist/
npm run preview  # preview the production build
```

## Write

Posts are Markdown files in `src/content/posts/`. That folder is also an
Obsidian vault folder — draft in Obsidian, `git commit` when ready to publish.

Frontmatter:

```md
---
title: "Your title"
description: "One-line summary for listings and SEO."
pubDate: 2026-09-28
tags: ["agents", "evals"]
draft: false # set true to hide
---
```

## Add a First 100 study

Add a Markdown file to `src/content/studies/`. The filename is the web address,
so `erebor.md` becomes `/first-100/erebor`. Copy an existing study for the
fields: the build fails if one is missing or misspelled. The home page, the
First 100 list, its filters, RSS and search all update on their own.

Write it in plain words. The title gives the result and the strategy behind it,
like "How Broccoli AI won its first customer by visiting 140 contractors".
Someone who only reads the titles should still learn ways to find customers.
Use a real number when there is one. The `idea` line under the title must be the
principle behind that same strategy, so the title shows it in action.

## Add a distribution strategy

1. Copy `src/content/strategies/_template.md` to a new name in the same folder.
   The filename is the web address, so `surround-sound.md` becomes
   `/distribution/surround-sound`.
2. Fill in every field. Set `order` to its place in the list.
3. Optional: add a wordless picture for its card at
   `src/diagrams/card-<filename>.svg`. Without one, the card shows only words.
4. Add its filename to the step where it fits in `src/data/distribution.json`.
   That file holds the sequence, the chains, and a `toStudy` list. Anything in
   `toStudy` shows in a "To study" section, which hides itself when it's empty.

The list, the home page, RSS and search pick it up on their own. Say whose
account a claim is, and mark your own reasoning as yours.

## Add a big idea

Edit `src/data/big-ideas.ts`. These are picked by hand: add one only if it's
useful beyond the company it came from. The first four show on the home page.

## Add a project or inspiration

Projects are in `src/data/projects.ts`. Inspiration is in
`src/data/inspiration.ts`, with a picture for each item in
`src/components/InspirationArt.astro`.

Posts and inspiration both show on `/notes`, grouped by `topic`. Add or rename
topics in `src/data/topics.ts`. Topics with nothing in them stay hidden.

## Search

Pagefind builds the search index after `astro build`, so search doesn't work in
`npm run dev`. To try it, run `npm run build && npm run preview`.

## Deploy (Cloudflare Pages)

Static output — no adapter needed.

1. Push this repo to GitHub.
2. Cloudflare dashboard → Pages → Create → Connect to Git.
3. Build command: `npm run build`. Output directory: `dist/`.
4. Add your custom domain under Pages → Custom domains.

## TODO

- [x] Set `SITE_URL` in `src/consts.ts` (collindching.com)
- [ ] Buy collindching.com and connect it to Cloudflare Pages
- [ ] OG images for social sharing
- [ ] Cloudflare Web Analytics snippet
- [ ] About page: rewrite in your own voice

