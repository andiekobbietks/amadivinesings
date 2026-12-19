import { describe, expect, it } from "vitest";
import { eventDateLabel, filterEvents, partitionEvents, safeTicketUrl, ukToday } from "./events";
import type { SiteEvent } from "@/content/site";

const events: SiteEvent[] = [
  { id: "live", title: "Gospel evening", category: "performance", location: "London", description: "Live music", startDate: "2027-04-08", endDate: "2027-04-11" },
  { id: "workshop", title: "Vocal workshop", category: "workshop", location: "Online", description: "Breath and voice", startDate: "2027-04-12" },
  { id: "undated", title: "BBC Gospel Proms", category: "performance", location: "Royal Albert Hall", description: "Career highlight" },
];

describe("event discovery rules", () => {
  it("keeps a multi-day event upcoming through its final day, then moves it into the archive", () => {
    expect(partitionEvents(events, "2027-04-11").upcoming.map((e) => e.id)).toEqual(["live", "workshop"]);
    expect(partitionEvents(events, "2027-04-12").past.map((e) => e.id)).toEqual(["live"]);
  });
  it("never presents an undated highlight as an upcoming booking", () => {
    expect(partitionEvents(events, "2027-04-01").upcoming.map((e) => e.id)).not.toContain("undated");
    expect(eventDateLabel(events[2])).toBe("Career highlight · date not listed");
  });
  it("combines the experience filter with case-insensitive venue search", () => {
    expect(filterEvents(events, "performance", "  LONDON ").map((e) => e.id)).toEqual(["live"]);
    expect(filterEvents(events, "workshop", "London")).toEqual([]);
  });
  it("rolls over by UK calendar date rather than a visitor’s local timezone", () => {
    expect(ukToday(new Date("2027-06-01T23:30:00Z"))).toBe("2027-06-02");
  });
  it("only exposes valid HTTPS ticket links", () => {
    expect(safeTicketUrl("javascript:alert(1)")).toBeUndefined();
    expect(safeTicketUrl("https://example.com/tickets")).toBe("https://example.com/tickets");
  });
});