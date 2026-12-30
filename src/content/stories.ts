import type { T } from "@/lib/i18n";

/**
 * The success-stories hub: research papers, white papers and case studies.
 * The list is empty until the team adds stories. To add one, append an entry below:
 * the hub, its filters, the department pages and a reading page pick it up with no other change.
 *
 * Example entry (copy, fill and remove the comment marks):
 * {
 *   slug: "sauni-saurashtra-dams",               // used in the address: /stories/sauni-saurashtra-dams
 *   type: "case-study",                           // "paper" | "white-paper" | "case-study"
 *   title: { gu: "…", en: "…" },
 *   summary: { gu: "…", en: "…" },               // one or two sentences for the card
 *   depts: ["water"],                             // department page keys (see deptNames.ts)
 *   year: 2025,                                   // the year the story is about, for the era filter
 *   published: "2026-03-01",
 *   publisher: { gu: "…", en: "…" },             // who wrote or published it
 *   pdf: "/stories/sauni.pdf",                    // optional: file in public/stories
 *   body: [{ gu: "…", en: "…" }],                // paragraphs for the reading page
 *   sources: [{ name: { gu: "…", en: "…" }, url: "https://…" }],
 * },
 */
export type StoryType = "paper" | "white-paper" | "case-study";

export type Story = {
  slug: string;
  type: StoryType;
  title: T;
  summary: T;
  depts: string[];
  year: number;
  published: string;
  publisher: T;
  pdf?: string;
  body: T[];
  sources: { name: T; url?: string }[];
};

export const STORIES: Story[] = [];

export const STORY_TYPES: { id: StoryType; name: T; about: T }[] = [
  { id: "paper", name: { gu: "સંશોધન પત્ર", en: "Research paper" }, about: { gu: "કોઈ યોજના કે ક્ષેત્રનો અભ્યાસ, લેખક, તારીખ અને PDF સાથે.", en: "A study of a scheme or sector, with authors, date and a PDF." } },
  { id: "white-paper", name: { gu: "શ્વેત પત્ર", en: "White paper" }, about: { gu: "વિભાગ પ્રમાણે નીતિ સમજૂતી અને દસ્તાવેજ.", en: "Policy explainers and position papers, by department." } },
  { id: "case-study", name: { gu: "કેસ સ્ટડી", en: "Case study" }, about: { gu: "એક જગ્યા, એક યોજના, એક બદલાવ: ફોટા અને આંકડા સાથે.", en: "One place, one scheme, one change: told with photos and numbers." } },
];

export const ERA_FILTERS: { id: string; from: number; to: number; name: T }[] = [
  { id: "2001-2011", from: 2001, to: 2010, name: { gu: "2001–2011", en: "2001–2011" } },
  { id: "2011-2016", from: 2011, to: 2015, name: { gu: "2011–2016", en: "2011–2016" } },
  { id: "2016-2021", from: 2016, to: 2020, name: { gu: "2016–2021", en: "2016–2021" } },
  { id: "2021-2026", from: 2021, to: 2026, name: { gu: "2021–2026", en: "2021–2026" } },
];

export const getStory = (slug: string) => STORIES.find((s) => s.slug === slug);
