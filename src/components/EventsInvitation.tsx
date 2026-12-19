import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Wordmark from "./Wordmark";

const EventsInvitation = () => (
  <section aria-label="Discover Anna’s events" className="px-5 pb-16">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[var(--radius)] border border-border bg-card p-7 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-5">
        <CalendarDays className="h-10 w-10 shrink-0 text-sun" aria-hidden />
        <div><p className="label-mono text-muted-foreground">Beyond the screen</p><h2 className="mt-2 text-3xl md:text-4xl">Meet the voice. Feel the music.</h2></div>
      </div>
      <Dialog>
        <DialogTrigger className="event-button shrink-0">Discover events <ArrowUpRight className="h-4 w-4" aria-hidden /></DialogTrigger>
        <DialogContent className="max-w-lg rounded-[var(--radius)]">
          <p className="label-mono text-sun">Live experiences</p>
          <DialogTitle className="text-4xl">Your next moment with Anna</DialogTitle>
          <DialogDescription className="text-base leading-relaxed">Discover <Wordmark className="text-lg" /> on stage, explore her musical journey, or invite Anna to your event. Public dates will appear once confirmed.</DialogDescription>
          <div className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">New here? The events page includes an optional step-by-step tour. Nothing starts automatically.</div>
          <Link to="/events" className="event-button">Explore all events <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
        </DialogContent>
      </Dialog>
    </div>
  </section>
);
export default EventsInvitation;