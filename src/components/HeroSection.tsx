import { motion } from "framer-motion";
import heroImage from "@/assets/hero-image.jpg";
import { Instagram } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Fashion styling editorial"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-accent text-lg md:text-xl tracking-[0.3em] uppercase text-primary mb-6"
        >
          Personal & Virtual Fashion Stylist
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-[0.95]"
        >
          <span className="text-gold-gradient">TheGurl</span>
          <br />
          <span className="text-foreground italic">Stylez</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-accent text-2xl md:text-3xl italic text-muted-foreground mt-6 mb-10"
        >
          "Where That Girl Styles You"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#book"
            className="bg-gold-gradient px-8 py-4 text-sm font-body font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Book a Styling Session
          </a>
          <a
            href="https://www.instagram.com/thegurlstylez_/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-primary px-8 py-4 text-sm font-body font-semibold uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center gap-2"
          >
            <Instagram size={18} />
            Follow on Instagram
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-[1px] h-16 bg-gradient-to-b from-transparent via-primary to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
