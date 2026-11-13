import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmbedGallery from "@/components/EmbedGallery";
import { Instagram } from "lucide-react";

const About = () => {
  const { data: content } = useQuery({
    queryKey: ["site_content"],
    queryFn: async () => {
      const { data } = await supabase.from("site_content").select("*");
      const map: Record<string, string> = {};
      data?.forEach((c) => (map[c.content_key] = c.content_value));
      return map;
    },
  });

  const bio = content?.about_bio || "";
  const journey = content?.about_journey || "";
  const philosophy = content?.about_philosophy || "";

  const stats = [
    { label: "Clients Styled", value: "200+" },
    { label: "Instagram Followers", value: "205+" },
    { label: "Pinterest Boards", value: "6" },
    { label: "Years Experience", value: "3+" },
  ];

  const timeline = [
    { year: "2022", title: "The Spark", desc: "Started styling friends and documenting looks on Instagram." },
    { year: "2023", title: "TheGurlStylez Born", desc: "Launched the brand — personal & virtual styling sessions go live." },
    { year: "2024", title: "Going Digital", desc: "Pinterest boards, TikTok content, and a growing client base across the UK." },
    { year: "2025", title: "Scaling Up", desc: "Event styling, brand collaborations, and building the ultimate style hub." },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-accent text-sm tracking-[0.4em] uppercase text-primary mb-4"
        >
          The Stylist Behind It All
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-5xl md:text-7xl font-bold mb-6"
        >
          Meet <span className="italic text-gold-gradient">Lizzy</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-accent text-xl italic text-muted-foreground max-w-lg mx-auto"
        >
          Personal & Virtual Fashion Stylist · Based in Nottingham, UK
        </motion.p>
      </section>

      {/* Bio */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-body text-base leading-relaxed text-foreground/90"
          >
            {bio}
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-secondary/50">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-display text-4xl font-bold text-gold-gradient">{s.value}</p>
              <p className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mt-2">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-center mb-16">
            My <span className="italic text-gold-gradient">Journey</span>
          </h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative pl-12 pb-12 last:pb-0"
              >
                <div className="absolute left-2 top-1 w-5 h-5 rounded-full border-2 border-primary bg-background" />
                <span className="font-display text-sm text-primary font-bold">{t.year}</span>
                <h3 className="font-display text-xl font-semibold mt-1">{t.title}</h3>
                <p className="font-body text-sm text-muted-foreground mt-1">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 px-6 bg-secondary/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-6">
            My <span className="italic text-gold-gradient">Philosophy</span>
          </h2>
          <p className="font-body text-base leading-relaxed text-foreground/90">{philosophy}</p>
        </div>
      </section>

      {/* The Journey Story */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-6">
            The <span className="italic text-gold-gradient">Story</span>
          </h2>
          <p className="font-body text-base leading-relaxed text-foreground/90">{journey}</p>
        </div>
      </section>

      {/* Embedded Content */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-center mb-4">
            Featured <span className="italic text-gold-gradient">Content</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground text-center mb-12">
            See my latest looks, style boards, and content across platforms.
          </p>
          <EmbedGallery />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-secondary/50 text-center">
        <h2 className="font-display text-4xl font-bold mb-4">
          Ready to Get <span className="italic text-gold-gradient">Styled</span>?
        </h2>
        <p className="font-body text-sm text-muted-foreground mb-8 max-w-md mx-auto">
          Book a session and let's create your signature look together.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/#book"
            className="inline-block bg-gold-gradient px-8 py-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Book a Session
          </a>
          <a
            href="https://www.instagram.com/thegurlstylez_/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-primary px-8 py-4 font-body text-xs uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Instagram size={16} /> Follow on Instagram
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
