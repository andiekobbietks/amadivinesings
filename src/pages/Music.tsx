import PageShell from "@/components/PageShell";
import { Link } from "react-router-dom";
import TikTokPerformances from "@/components/TikTokPerformances";
import { Section } from "@/components/Section";
import { stages } from "@/content/site";
import strip from "@/assets/anna-stages-strip.jpg.asset.json";

const occasions = ["Church services & worship nights", "Weddings & celebrations", "Concerts & gospel events", "Corporate & community events"];

const Music = () => (
  <PageShell>
    <Section label="Music & performances" title={<>Am a diva. <span className="text-sun">I am divine.</span></>}>
      <p className="max-w-2xl text-lg text-muted-foreground">Amadivine is the stage name of Anna: bold colour, big voice, and faith at the centre. Gospel, worship and soul, sung with joy and no apology for taking up space.</p>
      <Link to="/events" className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold text-sun hover:bg-card">Explore events & live experiences →</Link>
      <div className="mt-10 overflow-hidden rounded-[var(--radius)] bg-cream"><img src={strip.url} alt="Logos of stages Anna has performed on" className="w-full" /></div>
    </Section>
    <Section label="Featured on" title="Stages & choirs">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {stages.map((s, i) => (
          <div key={s.name} className={`rounded-[var(--radius)] p-6 ${i % 3 === 0 ? "bg-plum" : i % 3 === 1 ? "bg-card" : "bg-violet"}`}>
            <p className="display text-3xl text-cream">{s.name}</p>
            <p className="mt-2 text-sm text-cream/80">{s.note}</p>
          </div>
        ))}
      </div>
    </Section>
    <TikTokPerformances />
    <Section label="Book Amadivine" title="Sing at your event">
      <div className="grid gap-4 md:grid-cols-2">
        <ul className="space-y-3">
          {occasions.map((o) => <li key={o} className="display border-b border-border pb-3 text-3xl">{o}</li>)}
        </ul>
        <div className="flex flex-col justify-between rounded-[var(--radius)] bg-sun p-8 text-aubergine">
          <p className="text-lg font-semibold">Tell Anna the date, the place and the feeling you want in the room.</p>
          <a href="/?service=performance#book" className="mt-8 self-start rounded-full bg-aubergine px-7 py-3 font-semibold text-cream hover:bg-plum">Request a booking</a>
        </div>
      </div>
    </Section>
  </PageShell>
);
export default Music;
