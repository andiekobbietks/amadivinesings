import { describe, it, expect } from "vitest";
import { templateDraft, buildMessages, isPerformance } from "./replyDraft";

const coaching = { name: "Jo Bloggs", email: "jo@x.com", service: "Vocal coaching", style_notes: "help" };
const gig = { name: "Sam", email: "s@x.com", service: "Book Amadivine", occasion: "Wedding", style_notes: "June" };

describe("reply drafts", () => {
  it("never states prices; leaves them for Anna to confirm", () => {
    expect(templateDraft(coaching)).toContain("[Anna to confirm]");
    expect(templateDraft(gig)).not.toMatch(/£|\$/);
  });
  it("tells the model not to invent prices or dates", () => {
    expect(buildMessages(coaching)[0].content).toMatch(/Never state prices, dates/);
  });
  it("separates performance from coaching requests", () => {
    expect(isPerformance(gig)).toBe(true);
    expect(isPerformance(coaching)).toBe(false);
  });
});
