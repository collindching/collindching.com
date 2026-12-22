// The sections on /notes, in order. Inspiration and posts each belong to one.
export const topics = [
  { id: "marketing", label: "Marketing", about: "Getting people to notice, and to care." },
  { id: "founders", label: "Founders", about: "People who built great companies, in their own words." },
  { id: "explaining", label: "Explaining ideas", about: "Making hard things easy to understand." },
  { id: "design", label: "Design", about: "Making things people want to look at." },
  { id: "building", label: "Building", about: "What I learn from making things." },
] as const;

export type Topic = (typeof topics)[number]["id"];
export const topicIds = topics.map((t) => t.id) as [Topic, ...Topic[]];
