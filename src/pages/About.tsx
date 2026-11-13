import PageShell from "@/components/PageShell";
import { Section } from "@/components/Section";
import { timeline } from "@/content/site";
import portrait from "@/assets/anna-portrait.jpg.asset.json";

const chapters = [
  {
    title: "The beginning: where it all started",
    paras: [
      "Where do I begin? My relationship with music started long before I understood what it would eventually mean to me. Some of my earliest memories take me back to childhood in Italy, where my neighbour was learning to play the piano. We shared a fascination with music. She would sit at the piano, playing melodies, while I sang alongside her, often singing the Christian songs I knew and loved. Looking back, those simple moments were the beginning of something much greater.",
      "As I grew older and started secondary school, my interest in music developed into something more intentional. I began learning to play the keyboard and reading music from sheet notation. I genuinely enjoyed my music lessons, particularly because of my music teacher, Rita Marchetti, who became one of my earliest inspirations.",
      "Rita taught us far more than how to play music. She introduced us to music theory, the history of music, musical analysis and composition. She instilled in me the discipline, curiosity and commitment required to understand music as an art form. She encouraged us not simply to reproduce what we heard but to understand the stories, structures and emotions behind the music.",
      "One particular assignment became a defining moment in my early musical journey. We were asked to create an original composition. I decided to challenge myself by composing a song and accompanying myself. I remember Rita being astonished by my voice. She recognised a potential in me that I had not yet fully discovered. Following that experience, she wrote a letter to my mother, encouraging her to enrol me in singing lessons and consider a music school where I could receive formal vocal training.",
      "At the time, my mother was working a very humble job, but she did not allow our circumstances to stand in the way of my aspirations. She gladly supported the idea. I will never forget that summer. We visited the music school, completed the enrolment process, and I was finally given the opportunity to pursue something I had always enjoyed.",
    ],
  },
  {
    title: "Take the leap",
    paras: [
      "The dream had always been there. Perhaps what I needed was the courage, encouragement and positioning to pursue it. Encouragement came in unexpected ways. I remember speaking to an ICMP student ambassador who was also a guitarist, balancing his studies, family responsibilities and musical commitments. His reassurance that things would eventually align gave me a different perspective.",
      "A friend in Ghana also shared something that stayed with me: \"If you wait for perfect, you'll never move. Take the leap.\" Those words challenged me. How often do we postpone the things we feel called to do because we are waiting for the right circumstances, the perfect timing or a guarantee that everything will work out? Eventually, I decided to take the leap.",
    ],
  },
  {
    title: "The gift must not be buried",
    paras: [
      "Today, I find myself returning to the very thing that first captured my heart as a child. My decision to pursue vocal studies is about more than acquiring another qualification or developing my technical ability. It represents a willingness to invest in something that has been part of my identity for as long as I can remember.",
      "This story is about more than music. It is about identity, faith, courage, resilience and the discovery of purpose. I believe that gifts are entrusted to us for a reason. They are not meant to be buried beneath fear, uncertainty or the expectation that we must have everything figured out before taking the first step.",
      "I believe someone, somewhere, may be waiting to hear something through my voice that they have struggled to express themselves. Perhaps it is encouragement, hope, comfort or simply the reassurance that they are not alone. Through music, through worship and through faith, I hope to bring light into places where there is too much noise and darkness.",
      "The little girl who sang Christian songs alongside her neighbour's piano could never have imagined where that first note might lead. But perhaps the gift was always there, waiting to be nurtured, developed, understood and eventually shared. Don't wait for perfect. Don't bury what has been entrusted to you. Find the courage to unlock what is already within you. This is not the end of my story.",
    ],
  },
];

const About = () => (
  <PageShell>
    <section className="px-5 pb-10 pt-10">
      <div className="mx-auto grid max-w-6xl items-end gap-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="label-mono text-muted-foreground">(Anna's story)</p>
          <h1 className="mt-3 text-[clamp(3rem,9vw,7.5rem)]">Ama + a diva + <span className="text-sun">divine</span></h1>
          <p className="mt-6 max-w-xl text-muted-foreground">Amadivine is the name for the music and the stage. Anna is the person: the linguist, the teacher, the friend.</p>
        </div>
        <img src={portrait.url} alt="Portrait of Anna" className="aspect-[3/4] w-full rounded-[var(--radius)] object-cover md:col-span-5" />
      </div>
    </section>
    <Section label="The story, in a grid">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {timeline.map((t, i) => (
          <div key={t.k} className={`rounded-2xl p-6 ${i % 2 ? "bg-card" : "bg-plum"}`}>
            <p className="label-mono text-sun">{t.k}</p>
            <h3 className="mt-3 text-3xl">{t.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{t.b}</p>
          </div>
        ))}
      </div>
    </Section>
    {chapters.map((c) => (
      <Section key={c.title} label="In her words">
        <div className="grid gap-10 md:grid-cols-5">
          <h2 className="text-5xl md:col-span-2 md:text-6xl">{c.title}</h2>
          <div className="space-y-5 leading-relaxed text-foreground/90 md:col-span-3">{c.paras.map((p, i) => <p key={i}>{p}</p>)}</div>
        </div>
      </Section>
    ))}
  </PageShell>
);
export default About;
