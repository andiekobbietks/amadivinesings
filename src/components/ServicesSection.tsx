import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import servicesImage from "@/assets/services-image.jpg";

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { data: dbServices } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const { data, error } = await supabase.from("services").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const services = dbServices?.map((s) => ({
    title: s.title,
    price: s.price,
    features: (s.features as string[]) || [],
  })) ?? [
    { title: "Personal Styling", price: "From £75", features: ["In-person consultation", "Wardrobe audit", "Style profile creation", "Outfit curation"] },
    { title: "Virtual Styling", price: "From £45", features: ["Video consultation", "Digital mood boards", "Shopping links", "Ongoing support"] },
    { title: "Event Styling", price: "From £120", features: ["Occasion-specific looks", "Accessory pairing", "Hair & makeup direction", "Full look coordination"] },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <img src={servicesImage} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="font-accent text-sm tracking-[0.4em] uppercase text-primary mb-4">What We Offer</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold">
            <span className="italic text-gold-gradient">Services</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.15 }}
              className="bg-card border border-border p-8 hover:border-primary/60 transition-all group"
            >
              <span className="font-display text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                0{i + 1}
              </span>
              <h3 className="font-display text-2xl font-semibold mt-4 mb-2">{service.title}</h3>
              <p className="text-primary font-accent text-xl mb-6">{service.price}</p>
              <ul className="space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="font-body text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-1 bg-primary rounded-full" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className="mt-8 block text-center border border-primary px-6 py-3 font-body text-xs uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Book Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
