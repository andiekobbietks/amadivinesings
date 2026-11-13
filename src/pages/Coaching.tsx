import PageShell from "@/components/PageShell";
import { Section } from "@/components/Section";
import ServiceGrid from "@/components/ServiceGrid";
import { pillars } from "@/content/site";

const formats = [
  { t: "Single lesson", b: "Try a 1:1 session for voice, diction or language. A good first step.", c: "bg-cream text-aubergine" },
  { t: "Lesson packs", b: "Weekly lessons over a term, with goals set together and practice tracks between sessions.", c: "bg-sun text-aubergine" },
  { t: "Choirs & groups", b: "Workshops for gospel choirs, worship teams and schools: blend, diction and confidence.", c: "bg-plum text-cream" },
];

const faqs = [
  ["Do I need experience?", "No. Lessons start wherever you are, from first notes to stage preparation."],
  ["Online or in person?", "Both. Online lessons work well for voice and language; ask about in-person availability."],
  ["Which languages?", "Ask Anna about the languages you need for singing or speaking, including Italian and English."],
];

const Coaching = () => (
  <PageShell>
    <Section label="Coaching & courses" title={<>Sing it. Say it. <span className="text-sun">Mean it.</span></>}>
      <p className="mb-12 max-w-2xl text-lg text-muted-foreground">Coaching shaped by gospel stages, formal vocal training and a linguist's ear. Every lesson connects technique to the words you sing and the reason you sing them.</p>
      <ServiceGrid />
    </Section>
    <Section label="How it works" title="Lesson formats">
      <div className="grid gap-4 md:grid-cols-3">
        {formats.map((f) => (
          <div key={f.t} className={`rounded-[var(--radius)] p-7 ${f.c}`}>
            <h3 className="text-3xl">{f.t}</h3>
            <p className="mt-3 text-sm opacity-90">{f.b}</p>
          </div>
        ))}
      </div>
    </Section>
    <Section label="The method" title="What every lesson covers">
      <div className="divide-y divide-border">
        {pillars.map((p) => (
          <div key={p.n} className="grid gap-2 py-6 md:grid-cols-[120px_1fr_2fr]">
            <span className="display text-3xl text-sun">{p.n}</span>
            <h3 className="text-3xl">{p.title}</h3>
            <p className="text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>
    </Section>
    <Section label="Questions" title="Good to know">
      <div className="grid gap-4 md:grid-cols-3">
        {faqs.map(([q, a]) => (
          <div key={q} className="rounded-2xl bg-card p-6"><h3 className="text-2xl text-sun">{q}</h3><p className="mt-2 text-sm text-muted-foreground">{a}</p></div>
        ))}
      </div>
      <a href="/#book" className="mt-10 inline-block rounded-full bg-sun px-7 py-3 font-semibold text-aubergine hover:bg-sun-light">Book a lesson</a>
    </Section>
  </PageShell>
);
export default Coaching;
