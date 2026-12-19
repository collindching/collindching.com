// Work you like, shown on /notes under its topic. Newest first.
//
//   lesson:   what you learned from it, in one short line
//   about:    what it is, and why it works, in a sentence or two
//   use:      what you'd do with it yourself
//   title:    the account or work it came from
//   topic:    the section it goes in (see topics.ts)
//   added:    date you saved it, YYYY-MM-DD
//
// Each item has a picture in src/components/InspirationArt.astro, matched by
// slug(title). An item without one shows a plain card.

import type { Topic } from "./topics";

export interface InspirationItem {
  lesson: string;
  about: string;
  use: string;
  title: string;
  url: string;
  topic: Topic;
  added: string;
  art?: boolean;
}

export const slug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const inspiration: InspirationItem[] = [
  {
    lesson: "Let people play with the idea.",
    about: "Andrew Tang explains machine learning with small animations. In one, you drop a few points on the screen and watch each group form around them.",
    use: "Give people something to try instead of telling them how it works.",
    title: "ml.swe",
    url: "https://www.instagram.com/ml.swe/",
    topic: "explaining",
    added: "2026-10-05",
    art: true,
  },
  {
    lesson: "Show it instead of saying it.",
    about: "A brand film that opens with a dare: you can’t make a tech company look cool. Then the film does it. It got 52,000 likes.",
    use: "Make the work itself the proof.",
    title: "chrismansour__",
    url: "https://www.instagram.com/reel/DcpLuSIvaSx/",
    topic: "marketing",
    added: "2026-09-28",
    art: true,
  },
  {
    lesson: "Teach first, then offer to help.",
    about: "A sign company in Melbourne posted five sign trends, then offered a free quote to anyone who commented. It got 10,000 likes with 17,500 followers.",
    use: "End a useful post with one easy way to get help.",
    title: "designify",
    url: "https://www.instagram.com/p/Dc-3nkgk5uu/",
    topic: "marketing",
    added: "2026-09-26",
    art: true,
  },
  {
    lesson: "Start from one memory.",
    about: "Marina Budarina remembers a wind chime in a childhood doorway, and turned it into interactive art with a door for each country. It got 321,000 likes.",
    use: "Take something personal and find every version of it.",
    title: "marina_uiux",
    url: "https://www.instagram.com/reel/DavzH2FInra/",
    topic: "design",
    added: "2026-09-26",
    art: true,
  },
  {
    lesson: "Pick one format and repeat it.",
    about: "Qoves breaks down what makes faces attractive, using measurements and studies. Every post works the same way, and it has 1.19 million followers.",
    use: "Keep the format the same and change the subject.",
    title: "Qoves",
    url: "https://www.instagram.com/qoves/",
    topic: "marketing",
    added: "2026-09-25",
    art: true,
  },
  {
    lesson: "Make one bold choice at a time.",
    about: "Alena shares design tips as before and after pictures, changing one thing each time. You see right away why it’s better.",
    use: "When everything stands out, nothing does. Pick one thing.",
    title: "createwithalena",
    url: "https://www.instagram.com/createwithalena/",
    topic: "design",
    added: "2026-09-25",
    art: true,
  },
  {
    lesson: "Show it first, then name it.",
    about: "One video starts with a boat spinning in circles instead of finishing its race. Only then do you learn the AI term for it: misalignment.",
    use: "Start with something people can see, and save the term for the end.",
    title: "chrispathway",
    url: "https://www.instagram.com/chrispathway/",
    topic: "explaining",
    added: "2026-09-25",
    art: true,
  },
  {
    lesson: "Let people see the work.",
    about: "A quiet video of late-night studying, about being bad at something and refusing to stay bad. You see the desk, the notes and the equations.",
    use: "Share the practice, not only the result.",
    title: "pirknn",
    url: "https://www.instagram.com/reel/DdqIjWlxFvc/",
    topic: "marketing",
    added: "2026-09-25",
    art: true,
  },
  {
    lesson: "Make hard topics feel useful.",
    about: "Brain science explained in plain words, so life feels a little less scary.",
    use: "Start with how it helps someone, then explain the science.",
    title: "The Brain Lab Co.",
    url: "https://www.instagram.com/thebrainlabco/",
    topic: "explaining",
    added: "2026-09-22",
    art: true,
  },
  {
    lesson: "Use motion to explain.",
    about: "Animation that helps tell the story. It can show things you could never film.",
    use: "If the movement doesn’t explain something, leave it out.",
    title: "2511 Studio",
    url: "https://www.instagram.com/2511.studio/",
    topic: "design",
    added: "2026-09-22",
    art: true,
  },
  {
    lesson: "Getting attention isn’t enough.",
    about: "Animations that are hard to look away from, but don’t show the idea they’re about.",
    use: "Put the movement on the part you want people to remember.",
    title: "brainrotco",
    url: "https://www.instagram.com/brainrotco/",
    topic: "marketing",
    added: "2026-09-22",
    art: true,
  },
];
