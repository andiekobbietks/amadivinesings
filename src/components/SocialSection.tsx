import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Instagram } from "lucide-react";
import EmbedGallery from "@/components/EmbedGallery";

const SocialSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="font-accent text-sm tracking-[0.4em] uppercase text-primary mb-4">Stay Connected</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Follow the <span className="italic text-gold-gradient">Journey</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground max-w-xl mx-auto">
            Get daily style inspiration, behind-the-scenes looks, and exclusive content.
          </p>
        </motion.div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-16"
        >
          <div className="bg-card border border-border p-8 text-center max-w-2xl mx-auto">
            <Instagram className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-display text-2xl font-semibold mb-2">@thegurlstylez_</h3>
            <p className="font-accent text-lg italic text-muted-foreground mb-2">"Where That Girl Styles You"</p>
            <p className="font-body text-xs text-muted-foreground mb-6">
              Personal & Virtual Fashion Stylist · Currently Taking Bookings
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://www.instagram.com/thegurlstylez_/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gold-gradient px-8 py-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <span className="flex items-center gap-2">
                  <Instagram size={16} />
                  Follow on Instagram
                </span>
              </a>
              <a
                href="https://www.tiktok.com/@thegurlstylez_"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-primary px-8 py-4 font-body text-xs uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
                </svg>
                Follow on TikTok
              </a>
            </div>
          </div>
        </motion.div>

        {/* Embedded Content from DB */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <EmbedGallery featuredOnly />
        </motion.div>

        {/* Pinterest Boards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16"
        >
          <div className="text-center mb-8">
            <p className="font-accent text-sm tracking-[0.4em] uppercase text-primary mb-4">Style Boards</p>
            <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Pinterest <span className="italic text-gold-gradient">Inspiration</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { name: "NAILS4TGS", pins: "16 Pins", emoji: "💅" },
              { name: "Casual", pins: "6 Pins", emoji: "👟" },
              { name: "THEGURLSTYLEZ", pins: "8 Pins", emoji: "✨" },
              { name: "OOTN 🥂", pins: "4 Pins", emoji: "🥂" },
              { name: "Valentines 💌", pins: "6 Pins", emoji: "💌" },
              { name: "Holiday 🏝️", pins: "2 Pins", emoji: "🏝️" },
            ].map((board, i) => (
              <motion.a
                key={board.name}
                href="https://uk.pinterest.com/thegurlstylez_/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="bg-card border border-border p-6 text-center hover:border-primary/60 transition-all group"
              >
                <span className="text-3xl mb-3 block">{board.emoji}</span>
                <h4 className="font-display text-sm font-semibold group-hover:text-primary transition-colors">{board.name}</h4>
                <p className="font-body text-xs text-muted-foreground mt-1">{board.pins}</p>
              </motion.a>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="https://uk.pinterest.com/thegurlstylez_/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-primary px-8 py-4 font-body text-xs uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Explore All Boards on Pinterest →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialSection;
