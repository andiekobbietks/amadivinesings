import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="font-accent text-sm tracking-[0.4em] uppercase text-primary mb-4">Est. 2023</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">
            The <span className="italic text-gold-gradient">Vision</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold-gradient mx-auto mb-8" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <p className="font-accent text-xl md:text-2xl leading-relaxed text-foreground/80 mb-6">
              TheGurlStylez isn't just a styling service — it's a movement. We believe every woman deserves to feel 
              powerful, confident, and undeniably herself through fashion.
            </p>
            <p className="font-body text-sm leading-relaxed text-muted-foreground mb-8">
              From personal styling consultations to complete wardrobe overhauls, we curate looks that 
              tell your story. Whether you're stepping into a boardroom, hitting the town, or marking a 
              special occasion — we've got you covered.
            </p>
            <a
              href="https://www.instagram.com/thegurlstylez_/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-body text-xs tracking-[0.3em] uppercase text-primary border-b border-primary pb-1 hover:text-gold-light transition-colors"
            >
              @thegurlstylez_ →
            </a>
          </div>

          <div className="space-y-6">
            {[
              { number: "01", title: "Personal Styling", desc: "One-on-one consultations tailored to your unique style and body" },
              { number: "02", title: "Virtual Styling", desc: "Expert fashion advice from anywhere in the world" },
              { number: "03", title: "Event & Occasion", desc: "Head-turning looks for every moment that matters" },
            ].map((item, i) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.15 }}
                className="flex gap-4 items-start p-4 border border-border hover:border-primary/50 transition-colors group"
              >
                <span className="font-display text-3xl font-bold text-primary/30 group-hover:text-primary transition-colors">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold mb-1">{item.title}</h3>
                  <p className="font-body text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
