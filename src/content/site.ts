export const services = [
  {
    key: "vocal",
    title: "Vocal coaching",
    tag: "1:1 · online or in person",
    body: "Breath, tone, range and confidence. Lessons built around your voice and the songs you actually want to sing.",
  },
  {
    key: "diction",
    title: "Singing in other languages",
    tag: "Diction for singers",
    body: "Sing in Italian, English and beyond like you mean every word: pronunciation, vowels and phrasing that sound natural.",
  },
  {
    key: "language",
    title: "Language lessons",
    tag: "From a working linguist",
    body: "Practical, warm language lessons for everyday life, work and travel, with a musician's ear for sound and rhythm.",
  },
  {
    key: "performance",
    title: "Book Amadivine",
    tag: "Weddings · church · events",
    body: "Gospel, worship and soul for services, weddings, concerts and celebrations. Big voice, bold colour, real joy.",
  },
] as const;

export const pillars = [
  { n: "01", title: "Breath & body", body: "Support, posture and release, so the voice has somewhere to stand." },
  { n: "02", title: "Diction & language", body: "Clear words in any language. The linguist's ear meets the singer's mouth." },
  { n: "03", title: "Musicality", body: "Theory, phrasing and listening, taught the way Rita taught: understand the story behind the notes." },
  { n: "04", title: "Purpose & presence", body: "Gifts carry responsibility. Sing to serve, and take up the space you are given." },
];

export const stages = [
  { name: "BBC Gospel Proms", note: "Royal Albert Hall" },
  { name: "Britain's Got Talent", note: "National television" },
  { name: "UGCY", note: "University Gospel Choir of the Year" },
  { name: "Global Art workshops", note: "London & Sweden, dir. Donald Lawrence" },
  { name: "Liverpool Gospel Workshop", note: "Learning and creating together" },
  { name: "Purpose Academy", note: "Where music became service" },
];

export const timeline = [
  { k: "Italy", t: "A neighbour's piano", b: "Singing Christian songs beside the piano next door." },
  { k: "School", t: "Rita Marchetti", b: "Theory, history, composition, and a letter home about singing lessons." },
  { k: "Age 14", t: "Formal lessons", b: "Began serious vocal training at music school." },
  { k: "Age 17", t: "To the UK", b: "Kept singing through church and gospel choirs." },
  { k: "Stages", t: "Proms & BGT", b: "BBC Gospel Proms, Britain's Got Talent, UGCY." },
  { k: "Today", t: "Amadivine", b: "Vocal studies, coaching, and taking the leap." },
];

export const eventCategories = [
  { key: "all", label: "All experiences" },
  { key: "performance", label: "Performances" },
  { key: "workshop", label: "Workshops" },
] as const;

export type EventCategory = "performance" | "workshop";
export type SiteEvent = {
  id: string;
  title: string;
  category: EventCategory;
  description: string;
  location: string;
  startDate?: string; // ISO date, YYYY-MM-DD; omit for undated career highlights.
  endDate?: string;
  ticketUrl?: string; // Only confirmed https links supplied by Anna.
};

// No public dates have been confirmed. Add only Anna-approved events here.
export const scheduledEvents: SiteEvent[] = [];

export const eventHighlights: SiteEvent[] = stages.map((stage, index) => ({
  id: `stage-${index}`,
  title: stage.name,
  category: /workshop|academy/i.test(stage.name) ? "workshop" : "performance",
  location: stage.note,
  description: stage.name === "Britain's Got Talent"
    ? "Anna’s experience includes working as a backing vocalist on Britain’s Got Talent."
    : `${stage.name} is part of Anna’s musical journey. ${stage.note}.`,
}));

export const eventHostingOptions = [
  "Church services & worship nights",
  "Weddings & celebrations",
  "Concerts & community events",
] as const;
