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
    lesson: "Remove the friction and people do the rest.",
    about: "Shopify’s founder lists what he believes. One idea: the world is shaped more by friction than by rules, so Shopify tries to make starting a business almost effortless.",
    use: "Find the step where people give up, and remove it.",
    title: "Tobi Lütke’s beliefs",
    url: "https://tobi.org",
    topic: "founders",
    added: "2026-12-21",
  },
  {
    lesson: "Make AI the first thing you try.",
    about: "Lütke’s 2025 memo to Shopify staff: using AI is now a basic expectation. Before a team asks to hire, it has to show AI can’t do the job.",
    use: "Before adding people, try doing it with AI.",
    title: "Tobi Lütke’s AI memo",
    url: "https://x.com/tobi/status/1909251946235437514",
    topic: "founders",
    added: "2026-12-21",
  },
  {
    lesson: "Big things can be done fast.",
    about: "Patrick Collison collects ambitious projects that shipped quickly. Dee Hock launched what became Visa in 90 days and signed up over 100,000 customers.",
    use: "Set a short deadline and see what’s possible.",
    title: "Patrick Collison’s Fast",
    url: "https://patrickcollison.com/fast",
    topic: "founders",
    added: "2026-12-21",
  },
  {
    lesson: "Go deep on several things.",
    about: "Collison’s advice to his younger self: become an expert in a few things, learn what kind of work you enjoy, and make friends online with people who are great at what you like.",
    use: "Write to people who are great at what you want to learn.",
    title: "Patrick Collison’s advice",
    url: "https://patrickcollison.com/advice",
    topic: "founders",
    added: "2026-12-21",
  },
  {
    lesson: "Write to your customers once a year.",
    about: "Every year Patrick and John Collison write a long letter about Stripe and the internet economy. In 2024, businesses on Stripe took in $1.4 trillion, up 38%.",
    use: "Write a yearly letter about what you learned, with real numbers.",
    title: "Stripe’s 2024 letter",
    url: "https://stripe.com/annual-updates/2024",
    topic: "founders",
    added: "2026-12-21",
  },
  {
    lesson: "Plan first, then hand off the work.",
    about: "Cognition’s founder, who built Devin, on how coding is changing: you work out the plan with the AI, let it write the code on its own, then come back to review it.",
    use: "Spend the time on the plan, and hand off the doing.",
    title: "Scott Wu’s interview",
    url: "https://every.to/podcast/how-cognition-built-the-world-s-first-coding-agent-before-claude-code",
    topic: "founders",
    added: "2026-12-21",
  },
  {
    lesson: "Use the advantage you have.",
    about: "BYD couldn’t afford Japanese battery machines, so Wang Chuanfu broke the work into small steps people could do by hand. His batteries were as good and far cheaper.",
    use: "If you can’t buy the tool, split the job into steps you can do.",
    title: "Wang Chuanfu’s story",
    url: "https://interconnect.substack.com/p/wang-chuanfu-a-name-everyone-in-the",
    topic: "founders",
    added: "2026-12-21",
  },
  {
    lesson: "Ordinary people can do extraordinary things.",
    about: "ByteDance’s founder, in his last speech as CEO, on keeping an “ordinary mind”: drop the labels, like “executive” or “big company”, that stop you from asking simple questions.",
    use: "Use your own product like a new user would.",
    title: "Zhang Yiming’s speech",
    url: "https://interconnected.blog/zhang-yiming-last-speech/",
    topic: "founders",
    added: "2026-12-21",
  },
  {
    lesson: "Don’t settle for copying.",
    about: "A rare interview with DeepSeek’s founder. He says Chinese companies got used to following, and DeepSeek hires young researchers to do original work instead.",
    use: "Hire for curiosity, not experience.",
    title: "Liang Wenfeng’s interview",
    url: "https://www.chinatalk.media/p/deepseek-ceo-interview-with-chinas",
    topic: "founders",
    added: "2026-12-21",
  },
  {
    lesson: "Get ready for winter while it’s warm.",
    about: "Huawei’s founder, after studying Japan’s lost decade, asks how the company would survive a long freeze. Huawei will always face winter, he says, so prepare early.",
    use: "Plan for a bad year while things are going well.",
    title: "Ren Zhengfei’s essay",
    url: "https://www.pekingnology.com/p/huawei-founders-observation-of-japans",
    topic: "founders",
    added: "2026-12-21",
  },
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
  {
    title: "chartosaur",
    url: "https://www.instagram.com/chartosaur/",
    category: "design",
    note: "The Bob Ross of Charts — 244K followers teaching clear, impactful graphs for presentations. The engine: chart makeovers and case studies, each post a before/after with a named technique ('plotting just the mean misses the story — try these instead'; 'rank charts flatten the gaps — does your audience care about order or size of differences?'). Same funnel as the others: comment-gated guides (SHAPE, HEATMAP, GUIDE, DIVE) → playbook product → team training and dashboard audits in the bio. The steal for me: a library of chart principles I can lift straight into my own diagram work and content — distribution-aware (credibility killers, dressing charts for context), and decision-oriented (heatmaps that drive action, not decoration).",
    added: "2026-10-05",
  },
  {
    title: "mikestaniforth",
    url: "https://www.instagram.com/mikestaniforth/",
    category: "content",
    note: "Mike Staniforth — cinematographer/DoP (Man City doc, Disney+, Netflix) who pivoted into AI filmmaking. The format: fly-throughs of famous paintings — through Hokusai's Great Wave, inside Rembrandt's Night Watch (musketeer's hands → captain's shoulder → lieutenant's eye), through the glass of Hopper's Nighthawks (75K likes), into a Caravaggio. Extend the artwork to 9:16, build an AI camera journey, stitch it into a seamless loop. The move: the camera goes where no camera could ever go, and the journey IS the content. Same funnel: comment NIGHTHAWKS / NIGHTWATCH / WAVES and he DMs you the prompt, first frame, and loop setup. The steal: AI doesn't just replace the presenter — it unbinds the camera itself. What does a video look like when the camera can move like a drone through anything?",
    added: "2026-10-05",
  },
];
