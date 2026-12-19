import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowUpRight, CalendarDays, Check, Compass, MapPin, Mic2, Search, Share2 } from "lucide-react";
import { driver, type Driver } from "driver.js";
import "driver.js/dist/driver.css";
import PageShell from "@/components/PageShell";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { eventCategories, eventHighlights, eventHostingOptions, scheduledEvents, type SiteEvent } from "@/content/site";
import { eventDateLabel, filterEvents, partitionEvents, safeTicketUrl } from "@/lib/events";
import Wordmark from "@/components/Wordmark";

const Events = () => {
  const [params, setParams] = useSearchParams();
  const category = eventCategories.some((item) => item.key === params.get("type")) ? params.get("type")! : "all";
  const search = params.get("q") || "";
  const expanded = params.get("archive") === "all";
  const [selected, setSelected] = useState<SiteEvent | null>(null);
  const [shareStatus, setShareStatus] = useState("");
  const tour = useRef<Driver | null>(null);
  const tourButton = useRef<HTMLButtonElement>(null);
  const { upcoming, past } = partitionEvents(scheduledEvents);
  const filteredUpcoming = filterEvents(upcoming, category, search);
  const archive = filterEvents([...past, ...eventHighlights], category, search);
  const shownArchive = expanded ? archive : archive.slice(0, 3);
  const nextEvent = upcoming[0];

  useEffect(() => {
    const oldTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const oldDescription = description?.content;
    document.title = "Events & Live Experiences | AmaDivine — Anna";
    if (description) description.content = "Explore Anna’s live performance journey, upcoming confirmed events and vocal coaching. Invite AmaDivine to your wedding, worship night or community event.";
    return () => {
      tour.current?.destroy();
      document.title = oldTitle;
      if (description && oldDescription !== undefined) description.content = oldDescription;
    };
  }, []);

  const updateParam = (key: string, value: string) => setParams((previous) => {
    const next = new URLSearchParams(previous);
    if (value) next.set(key, value); else next.delete(key);
    if (key !== "archive") next.delete("archive");
    return next;
  }, { replace: true });

  const startTour = () => {
    tour.current?.destroy();
    tour.current = driver({
      animate: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      showProgress: true, progressText: "{{current}} of {{total}}", allowClose: true,
      allowKeyboardControl: true, overlayClickBehavior: "close", smoothScroll: false,
      popoverClass: "anna-tour", nextBtnText: "Next", prevBtnText: "Back", doneBtnText: "Finish tour",
      stagePadding: 8, stageRadius: 18,
      onDestroyed: () => { tourButton.current?.focus({ preventScroll: true }); },
      steps: [
        { element: "#events-intro", popover: { title: "Find your next moment", description: "This is Anna’s home for live music, shared learning and event invitations. Take this short tour, or close it at any time." } },
        { element: "#event-filters", popover: { title: "Make it your kind of experience", description: "Choose performances or workshops, then search by name or place. Your filters stay in the page link so you can share the same view." } },
        { element: "#upcoming-events", popover: { title: "Only confirmed dates", description: "Public events appear here once Anna confirms them. An empty list is not a ticket offer. If a date does not suit you, explore coaching below." } },
        { element: "#event-archive", popover: { title: "Explore Anna’s musical journey", description: "Open a highlight for more context. Show all reveals the full archive. Undated highlights are labelled clearly, not presented as upcoming events." } },
        { element: "#events-online", popover: { title: "You don’t have to wait for a stage", description: "Explore vocal coaching, singing in other languages and language lessons. Ask Anna about a format that works for you." } },
        { element: "#host-anna", popover: { title: "Bring the voice to your event", description: "Use the performance enquiry link for weddings, worship nights or community events. Bring your date, venue and musical ideas to the booking form." } },
        { element: "#share-events", popover: { title: "Pass the music on", description: "Copy this page link and share it with a friend, choir or event organiser. You can replay this guide whenever you like." } },
      ],
    });
    tour.current.drive();
  };

  const share = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus("Link copied. Share it with your people.");
    } catch { setShareStatus(`Copy this link: ${window.location.href}`); }
  };

  const renderCard = (event: SiteEvent) => (
    <article key={event.id} className="event-card group">
      <div className="flex items-center justify-between gap-4">
        <span className="label-mono text-sun">{event.category === "performance" ? "On stage" : "Learning together"}</span>
        <Mic2 className="h-6 w-6 text-orchid" aria-hidden />
      </div>
      <h3 className="mt-8 text-3xl md:text-4xl">{event.title}</h3>
      <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4 shrink-0" aria-hidden />{event.location}</p>
      <p className="mt-3 text-xs text-muted-foreground">{eventDateLabel(event)}</p>
      <button onClick={() => setSelected(event)} className="mt-6 inline-flex items-center gap-2 font-semibold text-sun hover:underline" aria-label={`Explore ${event.title}`}>Explore highlight <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden /></button>
    </article>
  );

  return (
    <PageShell>
      <section id="events-intro" className="px-5 pb-12 pt-8 md:pt-12">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-12">
          <div className="relative overflow-hidden rounded-[var(--radius)] bg-plum p-8 md:col-span-8 md:p-12">
            <p className="label-mono text-cream">Live music · Shared learning · Real connection</p>
            <h1 className="relative mt-8 text-6xl leading-[.98] sm:text-7xl lg:text-8xl">A voice.<br />A room.<br /><span className="text-sun">A moment.</span></h1>
            <p className="relative mt-7 max-w-md leading-relaxed text-cream">Experience Anna beyond the screen. Music that moves you, a voice that connects, and the confidence to take your own stage.</p>
            <a href="#upcoming-events" className="event-button mt-8">{nextEvent ? `Next: ${nextEvent.title}` : "Explore what’s ahead"}<ArrowDown className="h-4 w-4" aria-hidden /></a>
          </div>
          <aside className="flex flex-col justify-between gap-8 rounded-[var(--radius)] bg-cream p-8 text-aubergine md:col-span-4">
            <div><Mic2 className="h-10 w-10" aria-hidden /><p className="label-mono mt-8">The artist behind the moment</p><p className="mt-4"><Wordmark className="text-4xl [&>span:first-child]:text-aubergine" /></p><p className="mt-5 text-sm leading-relaxed">Singer. Vocal coach. Linguist.<br />Gospel, worship and soul.<br />Purpose at the centre.</p></div>
            <div className="border-t border-aubergine/20 pt-6"><p className="text-sm">First time here?</p><button ref={tourButton} onClick={startTour} className="mt-3 inline-flex items-center gap-2 rounded-full border border-aubergine px-5 py-3 text-sm font-semibold hover:bg-aubergine hover:text-cream"><Compass className="h-4 w-4" aria-hidden />Show me around</button><p className="mt-3 text-xs">7 short steps. Skip or replay any time.</p></div>
          </aside>
        </div>
      </section>

      <section className="border-t border-border px-5 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div id="event-filters" className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div role="group" aria-label="Filter event experiences" className="flex flex-wrap gap-2">
              {eventCategories.map((item) => <button key={item.key} aria-pressed={category === item.key} onClick={() => updateParam("type", item.key === "all" ? "" : item.key)} className={`rounded-full border px-5 py-3 text-sm transition-colors ${category === item.key ? "border-sun bg-sun text-aubergine" : "border-border bg-card text-foreground hover:border-sun"}`}>{item.label}</button>)}
            </div>
            <div className="relative lg:w-80"><Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" aria-hidden /><input aria-label="Search events and highlights" type="search" value={search} onChange={(e) => updateParam("q", e.target.value)} placeholder="Search a name or place" className="w-full rounded-full border border-border bg-card py-3 pl-12 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" /></div>
          </div>
          <div id="upcoming-events">
            <p className="label-mono text-muted-foreground">Coming up</p><h2 className="mt-3 text-4xl md:text-6xl">Your next <span className="text-sun">live moment</span></h2>
            {filteredUpcoming.length ? <div className="mt-8 grid gap-4 md:grid-cols-3">{filteredUpcoming.map(renderCard)}</div> : <div className="mt-8 flex flex-col gap-6 rounded-[var(--radius)] border border-dashed border-border bg-card p-8 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-5"><CalendarDays className="h-8 w-8 shrink-0 text-sun" aria-hidden /><div><h3 className="text-2xl">{upcoming.length ? "No dates match your search" : "The next chapter is taking shape"}</h3><p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{upcoming.length ? "Try another experience or clear your search." : "No public dates are confirmed here yet. In the meantime, explore Anna’s journey or invite her to your own event."}</p></div></div><Link to="/?service=performance#book" className="event-button shrink-0">Invite Anna <ArrowUpRight className="h-4 w-4" aria-hidden /></Link></div>}
          </div>
          <div id="event-archive" className="mt-20">
            <p className="label-mono text-muted-foreground">The stages so far</p><h2 className="mt-3 text-4xl md:text-6xl">Music with <span className="text-orchid">a story</span></h2>
            <p className="mt-5 max-w-2xl text-muted-foreground">From gospel choirs to national stages. These are career highlights, not events currently on sale.</p>
            <p className="mt-6 text-sm text-muted-foreground" role="status">{archive.length} {archive.length === 1 ? "highlight" : "highlights"} found · {shownArchive.length} shown</p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">{shownArchive.map(renderCard)}</div>
            {!archive.length && <div className="mt-6 rounded-xl border border-border p-8"><p>No highlights match this search.</p><button onClick={() => setParams((previous) => { const next = new URLSearchParams(previous); next.delete("q"); next.delete("type"); next.delete("archive"); return next; })} className="mt-4 font-semibold text-sun underline">Clear filters</button></div>}
            {archive.length > 3 && <button className="event-button-outline mx-auto mt-8 flex" aria-expanded={expanded} onClick={() => updateParam("archive", expanded ? "" : "all")}>{expanded ? "Show fewer highlights" : `Show all ${archive.length} highlights`}<ArrowDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden /></button>}
          </div>
        </div>
      </section>

      <section id="events-online" className="border-y border-border bg-card px-5 py-16 md:py-20"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-center"><div><p className="label-mono text-muted-foreground">Can’t make it in person?</p><h2 className="mt-3 text-4xl md:text-6xl">Your voice.<br /><span className="text-sun">Your starting point.</span></h2></div><div><p className="leading-relaxed text-muted-foreground">You don’t have to wait for a public event. Explore vocal coaching, diction for singers and language lessons with Anna. Ask about online or in-person lessons and build from where you are.</p><div className="mt-6 flex flex-wrap gap-3"><Link to="/coaching" className="event-button">Explore coaching <ArrowUpRight className="h-4 w-4" aria-hidden /></Link><Link to="/music" className="event-button-outline">Watch performances</Link></div></div></div></section>

      <section id="host-anna" className="px-5 py-16 md:py-20"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2"><div><p className="label-mono text-muted-foreground">For churches, venues & communities</p><h2 className="mt-3 text-4xl md:text-6xl">Make room<br />for <span className="text-sun">something real.</span></h2><p className="mt-6 max-w-md text-muted-foreground">Bring Anna’s voice to the people who matter to you. Tell her about the occasion, the place and the feeling you want in the room.</p></div><div className="rounded-[var(--radius)] bg-sun p-8 text-aubergine"><ul className="space-y-5">{eventHostingOptions.map((option) => <li key={option} className="flex items-center gap-3 font-semibold"><Check className="h-5 w-5 shrink-0" aria-hidden />{option}</li>)}</ul><Link to="/?service=performance#book" className="mt-8 inline-flex items-center gap-2 rounded-full bg-aubergine px-6 py-3 font-semibold text-cream hover:bg-plum">Request an event <ArrowUpRight className="h-4 w-4" aria-hidden /></Link><p className="mt-5 text-xs leading-relaxed">An enquiry is not a confirmed booking. Anna will discuss availability, format and fees with you.</p></div></div></section>

      <section id="share-events" className="border-t border-border px-5 py-12"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><h2 className="text-3xl">Good music deserves good company.</h2><p className="mt-3 text-sm text-muted-foreground">Send this page to your choir, your people or your event organiser.</p></div><button onClick={share} className="event-button-outline shrink-0"><Share2 className="h-4 w-4" aria-hidden />Copy page link</button></div><p className="mx-auto mt-4 max-w-6xl break-all text-sm text-sun" role="status">{shareStatus}</p></section>

      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="max-w-lg rounded-[var(--radius)]">
          {selected && <><p className="label-mono text-sun">{eventDateLabel(selected)}</p><DialogTitle className="text-4xl">{selected.title}</DialogTitle><DialogDescription className="text-base leading-relaxed">{selected.description}</DialogDescription><p className="flex items-start gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4 shrink-0" aria-hidden />{selected.location}</p>{safeTicketUrl(selected.ticketUrl) ? <a href={safeTicketUrl(selected.ticketUrl)} target="_blank" rel="noopener noreferrer" className="event-button">Event details & tickets <ArrowUpRight className="h-4 w-4" aria-hidden /></a> : <Link to="/music" className="event-button">Explore Anna’s music <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>}</>}
        </DialogContent>
      </Dialog>
    </PageShell>
  );
};
export default Events;