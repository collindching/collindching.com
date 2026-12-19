// The Big ideas page. Picked by hand: add an idea only if it's useful beyond
// the company it came from. The first four also show on the home page.
export const themes = [
  "Finding customers",
  "Deciding what to build",
  "Money",
  "Getting known",
] as const;

export interface BigIdea {
  theme: (typeof themes)[number];
  lead: string; // the idea, in one short sentence
  body: string; // the proof
  studies: string[]; // filenames in src/content/studies, without .md
}

export const bigIdeas: BigIdea[] = [
  {
    theme: "Money",
    lead: "Ask for money early.",
    body: "Amplitude’s founders asked their first 30 prospects if they were interested, not if they would pay. None paid early.",
    studies: ["amplitude"],
  },
  {
    theme: "Finding customers",
    lead: "Go where your customers already are.",
    body: "Amplitude started with its Y Combinator batchmates. Mercor found its first engineers through a university hackathon.",
    studies: ["amplitude", "mercor"],
  },
  {
    theme: "Deciding what to build",
    lead: "Being used isn’t the same as being useful.",
    body: "PostHog’s founders dropped a product with 600 users because it didn’t solve the problem.",
    studies: ["posthog"],
  },
  {
    theme: "Finding customers",
    lead: "Work next to your first customer.",
    body: "Broccoli AI spent about three months in a plumbing company’s office, building for its owner.",
    studies: ["broccoli-ai"],
  },
  {
    theme: "Deciding what to build",
    lead: "Your next idea may be inside the one that failed.",
    body: "Amplitude and PostHog both came from the analytics their founders needed for products that failed.",
    studies: ["amplitude", "posthog"],
  },
  {
    theme: "Getting known",
    lead: "Teach what you know.",
    body: "Some of Demand Curve’s first clients came from a growth guide its founder had published.",
    studies: ["demand-curve"],
  },
  {
    theme: "Deciding what to build",
    lead: "Start with one small job.",
    body: "Broccoli AI won its first customer with an automated call that reminded people about appointments.",
    studies: ["broccoli-ai"],
  },
  {
    theme: "Money",
    lead: "Sell to people who can pay.",
    body: "Amplitude asked a mobile game company for $1,000 a month, and it said yes.",
    studies: ["amplitude"],
  },
  {
    theme: "Finding customers",
    lead: "Listen before you sell.",
    body: "Broccoli AI’s founders visited about 140 contractors with a diary and no sales pitch.",
    studies: ["broccoli-ai"],
  },
  {
    theme: "Getting known",
    lead: "Show the product working.",
    body: "Chatbase went viral from one demo tweet. The account had 16 followers.",
    studies: ["chatbase"],
  },
  {
    theme: "Deciding what to build",
    lead: "Do it by hand first.",
    body: "Mercor matched engineers with startups over WhatsApp and Google Sheets before it built software.",
    studies: ["mercor"],
  },
  {
    theme: "Money",
    lead: "You can buy a product people already use.",
    body: "Bending Spoons’ first purchase was a keyboard app that cost about $10,000.",
    studies: ["bending-spoons"],
  },
];
