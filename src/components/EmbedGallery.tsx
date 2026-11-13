import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Instagram, ExternalLink } from "lucide-react";

const platformFilters = ["all", "instagram", "tiktok", "pinterest"] as const;

/** Extract Instagram embed URL from a post URL */
const getInstagramEmbedUrl = (url: string) => {
  // Convert https://www.instagram.com/thegurlstylez_/p/CODE/ → https://www.instagram.com/p/CODE/embed
  const match = url.match(/instagram\.com\/(?:[^/]+\/)?(?:p|reel)\/([^/?]+)/);
  if (match) return `https://www.instagram.com/p/${match[1]}/embed`;
  return null;
};

/** Extract TikTok embed URL */
const getTikTokEmbedUrl = (url: string) => {
  const match = url.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/);
  if (match) return `https://www.tiktok.com/embed/v2/${match[1]}`;
  // For photo posts
  const photoMatch = url.match(/tiktok\.com\/@[^/]+\/photo\/(\d+)/);
  if (photoMatch) return `https://www.tiktok.com/embed/v2/${photoMatch[1]}`;
  return null;
};

const EmbedGallery = ({ featuredOnly = false }: { featuredOnly?: boolean }) => {
  const [filter, setFilter] = useState<string>("all");

  const { data: embeds } = useQuery({
    queryKey: ["social_embeds"],
    queryFn: async () => {
      const { data, error } = await supabase.from("social_embeds").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  // Load Instagram embed script
  useEffect(() => {
    if (embeds?.some((e) => e.platform === "instagram")) {
      const existing = document.querySelector('script[src*="instagram.com/embed.js"]');
      if (!existing) {
        const script = document.createElement("script");
        script.src = "https://www.instagram.com/embed.js";
        script.async = true;
        document.body.appendChild(script);
      } else {
        (window as any).instgrm?.Embeds?.process();
      }
    }
  }, [embeds]);

  const filtered = embeds?.filter((e) => {
    if (featuredOnly && !e.featured) return false;
    if (filter !== "all" && e.platform !== filter) return false;
    return true;
  });

  if (!filtered?.length) return null;

  return (
    <div>
      {/* Filter chips */}
      {!featuredOnly && (
        <div className="flex gap-2 justify-center mb-8">
          {platformFilters.map((p) => (
            <button
              key={p}
              onClick={() => setFilter(p)}
              className={`font-body text-xs uppercase tracking-[0.15em] px-4 py-2 border transition-colors ${
                filter === p
                  ? "border-primary text-primary bg-primary/10"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((embed, i) => (
          <motion.div
            key={embed.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card border border-border overflow-hidden group"
          >
            {embed.platform === "instagram" && getInstagramEmbedUrl(embed.embed_url) ? (
              <div className="aspect-square">
                <iframe
                  src={getInstagramEmbedUrl(embed.embed_url)!}
                  className="w-full h-full border-0"
                  allowTransparency
                  allow="encrypted-media"
                  loading="lazy"
                  title={embed.title || "Instagram post"}
                />
              </div>
            ) : embed.platform === "tiktok" && getTikTokEmbedUrl(embed.embed_url) ? (
              <div className="aspect-[9/16] max-h-[500px]">
                <iframe
                  src={getTikTokEmbedUrl(embed.embed_url)!}
                  className="w-full h-full border-0"
                  allow="encrypted-media"
                  loading="lazy"
                  title={embed.title || "TikTok video"}
                />
              </div>
            ) : (
              /* Static showcase card */
              <a
                href={embed.embed_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-6 text-center hover:bg-secondary/50 transition-colors"
              >
                <div className="w-16 h-16 mx-auto mb-4 border border-border rounded-full flex items-center justify-center">
                  {embed.platform === "instagram" ? (
                    <Instagram size={24} className="text-primary" />
                  ) : embed.platform === "pinterest" ? (
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-primary">
                      <path d="M12 0a12 12 0 0 0-4.37 23.17c-.1-.94-.2-2.4.04-3.44l1.4-5.96s-.36-.72-.36-1.78c0-1.66.97-2.9 2.17-2.9 1.02 0 1.52.77 1.52 1.7 0 1.03-.66 2.57-.99 4-.28 1.2.6 2.17 1.78 2.17 2.13 0 3.77-2.25 3.77-5.5 0-2.87-2.06-4.88-5.01-4.88-3.42 0-5.42 2.56-5.42 5.2 0 1.03.4 2.13.89 2.73a.36.36 0 0 1 .08.34l-.33 1.36c-.05.22-.18.27-.4.16-1.5-.7-2.43-2.9-2.43-4.66 0-3.81 2.76-7.3 7.97-7.3 4.18 0 7.43 2.98 7.43 6.97 0 4.16-2.62 7.5-6.26 7.5-1.22 0-2.37-.64-2.77-1.39l-.75 2.87c-.27 1.06-1.01 2.38-1.5 3.18A12 12 0 1 0 12 0z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-primary">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
                    </svg>
                  )}
                </div>
                <h3 className="font-display text-lg font-semibold group-hover:text-primary transition-colors">
                  {embed.title || embed.platform}
                </h3>
                <p className="font-body text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1">
                  View on {embed.platform} <ExternalLink size={12} />
                </p>
              </a>
            )}
            {embed.title && (embed.platform === "instagram" || embed.platform === "tiktok") && getInstagramEmbedUrl(embed.embed_url) && (
              <div className="p-3 border-t border-border">
                <p className="font-body text-xs text-muted-foreground">{embed.title}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default EmbedGallery;
