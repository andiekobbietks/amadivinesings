import { services } from "@/content/site";

export type BookingRequest = {
  name: string;
  email: string;
  service: string;
  occasion?: string | null;
  style_notes: string;
};

/** Only confirmed site facts go to the model; it must not invent prices, dates or availability. */
export const confirmedFacts = () =>
  services.map((s) => `- ${s.title} (${s.tag}): ${s.body}`).join("\n");

export const isPerformance = (r: BookingRequest) =>
  /perform|book amadivine|wedding|church|event|concert/i.test(`${r.service} ${r.occasion ?? ""}`);

export const buildMessages = (r: BookingRequest) => [
  {
    role: "system" as const,
    content:
      "You are drafting an email reply for Anna (Amadivine), singer, vocal coach and linguist. Warm, confident, brief (under 150 words). " +
      "Use ONLY these confirmed services:\n" + confirmedFacts() +
      "\nNever state prices, dates, availability or promises not given. Where those are needed, write [Anna to confirm]. Sign off as Anna.",
  },
  {
    role: "user" as const,
    content: `Request type: ${isPerformance(r) ? "performance booking" : "coaching"}\nName: ${r.name}\nService: ${r.service}\nOccasion: ${r.occasion || "not given"}\nMessage: ${r.style_notes}\n\nWrite the reply body only.`,
  },
];

/** Used when the laptop's browser can't run the on-device model. */
export const templateDraft = (r: BookingRequest) => {
  const first = r.name.trim().split(/\s+/)[0] || "there";
  const body = isPerformance(r)
    ? `Thank you for thinking of Amadivine for ${r.occasion || "your event"}. I'd love to hear more: the date, venue and the feel you're after. Fees and availability: [Anna to confirm].`
    : `Thank you for reaching out about ${r.service.toLowerCase()}. I'd love to hear what you want your voice to do next. Lesson times and pricing: [Anna to confirm].`;
  return `Hi ${first},\n\n${body}\n\nTake the leap,\nAnna\nAmadivine.`;
};

export const mailtoFor = (r: BookingRequest, body: string) =>
  `mailto:${encodeURIComponent(r.email)}?subject=${encodeURIComponent("Re: your Amadivine request")}&body=${encodeURIComponent(body)}`;
