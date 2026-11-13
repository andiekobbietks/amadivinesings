import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
import { services } from "@/content/site";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  instagram_handle: z.string().trim().max(100).optional(),
  service: z.string().min(1),
  occasion: z.string().trim().max(500).optional(),
  style_notes: z.string().trim().min(1).max(2000),
});

const field = "w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-sun focus:outline-none";
const lbl = "label-mono mb-2 block text-muted-foreground";

const BookingForm = () => {
  const [params] = useSearchParams();
  const [busy, setBusy] = useState(false);
  const initial = services.some((s) => s.key === params.get("service")) ? params.get("service")! : "";

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const parsed = schema.safeParse({
      name: f.get("name"),
      email: f.get("email"),
      instagram_handle: (f.get("instagram_handle") as string) || undefined,
      service: f.get("service"),
      occasion: (f.get("occasion") as string) || undefined,
      style_notes: f.get("style_notes"),
    });
    if (!parsed.success) return toast.error("Please fill in all required fields correctly.");
    setBusy(true);
    const d = parsed.data;
    const { error } = await supabase.from("style_submissions").insert({
      name: d.name, email: d.email, instagram_handle: d.instagram_handle || null,
      service: d.service, occasion: d.occasion || null, style_notes: d.style_notes,
    });
    setBusy(false);
    if (error) toast.error("Something went wrong. Please try again.");
    else { toast.success("Thank you! Anna will be in touch soon."); form.reset(); }
  };

  return (
    <section id="book" className="border-t border-border px-5 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="label-mono text-muted-foreground">(Get started)</p>
          <h2 className="mt-2 text-6xl md:text-8xl">Take the <span className="text-sun">leap</span></h2>
          <p className="mt-6 text-muted-foreground">Book a lesson, ask about language coaching, or invite Amadivine to sing. Tell Anna a little about you and she'll reply by email.</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-5 rounded-[var(--radius)] bg-card p-6 md:col-span-3 md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div><label className={lbl}>Name *</label><input name="name" required maxLength={100} className={field} placeholder="Your name" /></div>
            <div><label className={lbl}>Email *</label><input name="email" type="email" required maxLength={255} className={field} placeholder="you@email.com" /></div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={lbl}>I'm interested in *</label>
              <select name="service" required defaultValue={initial} key={initial} className={field}>
                <option value="">Choose one</option>
                {services.map((s) => <option key={s.key} value={s.key}>{s.title}</option>)}
              </select>
            </div>
            <div><label className={lbl}>Phone or socials</label><input name="instagram_handle" maxLength={100} className={field} placeholder="Optional" /></div>
          </div>
          <div><label className={lbl}>Level, language or event date</label><input name="occasion" maxLength={500} className={field} placeholder="e.g. beginner singer, Italian diction, wedding on 12 June" /></div>
          <div><label className={lbl}>Tell Anna about your goals *</label><textarea name="style_notes" required rows={5} maxLength={2000} className={`${field} resize-none`} placeholder="What would you love to sing, say or celebrate?" /></div>
          <button disabled={busy} className="w-full rounded-full bg-sun py-4 text-sm font-semibold uppercase tracking-widest text-aubergine hover:bg-sun-light disabled:opacity-50">
            {busy ? "Sending..." : "Send request"}
          </button>
        </form>
      </div>
    </section>
  );
};
export default BookingForm;
