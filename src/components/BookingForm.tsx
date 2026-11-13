import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const submissionSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  instagram_handle: z.string().trim().max(100).optional(),
  service: z.string().min(1),
  occasion: z.string().trim().max(500).optional(),
  style_notes: z.string().trim().min(1).max(2000),
});

const BookingForm = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const raw = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      instagram_handle: (formData.get("instagram_handle") as string) || undefined,
      service: formData.get("service") as string,
      occasion: (formData.get("occasion") as string) || undefined,
      style_notes: formData.get("style_notes") as string,
    };

    const parsed = submissionSchema.safeParse(raw);
    if (!parsed.success) {
      toast.error("Please fill in all required fields correctly.");
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase.from("style_submissions").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      instagram_handle: parsed.data.instagram_handle || null,
      service: parsed.data.service,
      occasion: parsed.data.occasion || null,
      style_notes: parsed.data.style_notes,
    });
    setIsSubmitting(false);

    if (error) {
      toast.error("Something went wrong. Please try again.");
    } else {
      toast.success("Submission received! We'll be in touch soon ✨");
      (e.target as HTMLFormElement).reset();
    }
  };

  return (
    <section ref={ref} id="book" className="py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="font-accent text-sm tracking-[0.4em] uppercase text-primary mb-4">Get Styled</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Submit Your <span className="italic text-gold-gradient">Request</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto">
            Ready to elevate your style? Fill out the form below and let's create something stunning together.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                maxLength={100}
                className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Email *
              </label>
              <input
                type="email"
                name="email"
                required
                maxLength={255}
                className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Instagram Handle
              </label>
              <input
                type="text"
                name="instagram_handle"
                maxLength={100}
                className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                placeholder="@yourhandle"
              />
            </div>
            <div>
              <label className="block font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Service *
              </label>
              <select
                name="service"
                required
                className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
              >
                <option value="">Select a service</option>
                <option value="personal">Personal Styling</option>
                <option value="virtual">Virtual Styling</option>
                <option value="event">Event Styling</option>
                <option value="wardrobe">Wardrobe Overhaul</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Occasion / Event
            </label>
            <input
              type="text"
              name="occasion"
              maxLength={500}
              className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
              placeholder="e.g. Birthday party, Wedding, Work event..."
            />
          </div>

          <div>
            <label className="block font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Tell Us About Your Style *
            </label>
            <textarea
              name="style_notes"
              required
              rows={5}
              maxLength={2000}
              className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors resize-none"
              placeholder="Describe your style preferences, body type considerations, budget range, and what you're looking for..."
            />
          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-gold-gradient px-12 py-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Submit Your Request"}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingForm;
