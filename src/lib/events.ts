import type { SiteEvent } from "@/content/site";

export function ukToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const value = (type: string) => parts.find((p) => p.type === type)?.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function partitionEvents(events: readonly SiteEvent[], today = ukToday()) {
  return {
    upcoming: events.filter((event) => event.startDate && (event.endDate || event.startDate) >= today)
      .sort((a, b) => a.startDate!.localeCompare(b.startDate!) || a.id.localeCompare(b.id)),
    past: events.filter((event) => event.startDate && (event.endDate || event.startDate) < today)
      .sort((a, b) => b.startDate!.localeCompare(a.startDate!) || a.id.localeCompare(b.id)),
  };
}

export function filterEvents(events: readonly SiteEvent[], category: string, search: string) {
  const query = search.trim().toLocaleLowerCase();
  return events.filter((event) => (category === "all" || event.category === category)
    && `${event.title} ${event.location} ${event.description}`.toLocaleLowerCase().includes(query));
}

export function eventDateLabel(event: SiteEvent) {
  if (!event.startDate) return "Career highlight · date not listed";
  const format = (date: string) => new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "Europe/London",
  }).format(new Date(`${date}T12:00:00Z`));
  return event.endDate && event.endDate !== event.startDate
    ? `${format(event.startDate)} – ${format(event.endDate)}` : format(event.startDate);
}

export function safeTicketUrl(url?: string) {
  if (!url) return undefined;
  try { const parsed = new URL(url); return parsed.protocol === "https:" ? parsed.href : undefined; }
  catch { return undefined; }
}