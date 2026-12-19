import Wordmark from "@/components/Wordmark";
import { Link } from "react-router-dom";
import PageShell from "@/components/PageShell";
import { Section } from "@/components/Section";
import ServiceGrid from "@/components/ServiceGrid";
import BookingForm from "@/components/BookingForm";
import EventsInvitation from "@/components/EventsInvitation";
import { pillars, stages } from "@/content/site";
import portrait from "@/assets/anna-portrait.jpg.asset.json";

const Index = () => (
  <PageShell>
    <section className="px-5 pb-16 pt-6 md:pt-10">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-12">
        <div className="flex min-h-[380px] flex-col justify-end rounded-[var(--radius)] bg-plum p-7 md:col-span-8 md:min-h-[460px]">
          <p className="label-mono text-cream/70">(Singer · Vocal coach · Linguist)</p>
          <h1 className="mt-3 text-[clamp(3.4rem,11vw,9rem)]"><Wordmark /></h1>
        </div>
        <div className="overflow-hidden rounded-[var(--radius)] bg-cream md:col-span-4 md:row-span-2">
          <img src={portrait.url} alt="Anna, the artiste Amadivine, in purple braids and orange glasses" className="h-full min-h-[420px] w-full object-cover object-[50%_20%]" />
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-[var(--radius)] bg-sun p-7 text-aubergine md:col-span-4">
          <p className="text-lg font-semibold leading-snug">Find your voice, in every language. Vocal coaching and language lessons with Anna.</p>
          <a href="#book" className="self-start rounded-full bg-aubergine px-6 py-3 text-sm font-semibold text-cream hover:bg-plum">Book a lesson</a>
        </div>
        <div className="rounded-[var(--radius)] bg-cream p-7 text-aubergine md:col-span-4">
          <p className="display text-3xl">"Don't bury what has been entrusted to you."</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            {["BBC Gospel Proms", "Britain's Got Talent", "UGCY"].map((c) => <span key={c} className="rounded-full border-[1.5px] border-current px-3 py-1">{c}</span>)}
          </div>
        </div>
      </div>
    </section>

    <EventsInvitation />

    <Section label="What we can work on" title={<>Lessons & <span className="text-sun">bookings</span></>}>
      <ServiceGrid />
    </Section>

    <Section label="The method" title={<>Four parts of <span className="text-orchid">one voice</span></>} className="bg-gradient-braid">
      <div className="grid gap-4 md:grid-cols-4">
        {pillars.map((p) => (
          <div key={p.n} className="rounded-[var(--radius)] border border-border bg-background/40 p-6 backdrop-blur">
            <p className="display text-5xl text-sun">{p.n}</p>
            <h3 className="mt-6 text-2xl">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>
      <Link to="/coaching" className="mt-10 inline-block rounded-full bg-cream px-6 py-3 text-sm font-semibold text-aubergine hover:bg-sun-light">See courses & lessons</Link>
    </Section>

    <Section label="Featured on" title="The stages so far">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {stages.map((s) => (
          <div key={s.name} className="rounded-2xl border border-border bg-card p-5">
            <p className="display text-2xl text-sun">{s.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.note}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section label="Where it began">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <h2 className="text-5xl md:text-7xl">From a neighbour's piano in Italy to the <span className="text-sun">Royal Albert Hall</span></h2>
        <div>
          <p className="text-muted-foreground">Anna's story starts with Christian songs sung beside the piano next door, a teacher named Rita who wrote home about her voice, and a move to the UK at seventeen. Gospel choirs, the BBC Proms and Britain's Got Talent followed. Now she teaches what she learned: diction, musicality and the courage to sing.</p>
          <Link to="/about" className="mt-6 inline-block font-semibold text-sun underline-offset-4 hover:underline">Read the full story →</Link>
        </div>
      </div>
    </Section>

    <BookingForm />
  </PageShell>
);
export default Index;
