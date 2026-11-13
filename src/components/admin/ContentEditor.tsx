import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useState, useEffect } from "react";

const ContentEditor = () => {
  const queryClient = useQueryClient();
  const [edits, setEdits] = useState<Record<string, string>>({});

  const { data: content, isLoading } = useQuery({
    queryKey: ["site_content"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_content").select("*").order("content_key");
      if (error) throw error;
      return data;
    },
  });

  useEffect(() => {
    if (content) {
      const map: Record<string, string> = {};
      content.forEach((c) => (map[c.content_key] = c.content_value));
      setEdits(map);
    }
  }, [content]);

  const saveMutation = useMutation({
    mutationFn: async ({ key, value }: { key: string; value: string }) => {
      const { error } = await supabase
        .from("site_content")
        .upsert({ content_key: key, content_value: value }, { onConflict: "content_key" });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site_content"] });
      toast.success("Saved!");
    },
    onError: () => toast.error("Failed to save"),
  });

  if (isLoading) return <p className="text-muted-foreground text-sm">Loading...</p>;

  const fields = [
    { key: "hero_title", label: "Hero Title", type: "input" },
    { key: "hero_tagline", label: "Hero Tagline", type: "input" },
    { key: "hero_quote", label: "Hero Quote", type: "input" },
    { key: "about_bio", label: "About Bio", type: "textarea" },
    { key: "about_journey", label: "About Journey", type: "textarea" },
    { key: "about_philosophy", label: "About Philosophy", type: "textarea" },
  ];

  return (
    <div>
      <h2 className="font-display text-2xl font-bold mb-6">Content Editor</h2>
      <div className="space-y-6 max-w-2xl">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="block font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              {f.label}
            </label>
            {f.type === "textarea" ? (
              <Textarea
                value={edits[f.key] ?? ""}
                onChange={(e) => setEdits((p) => ({ ...p, [f.key]: e.target.value }))}
                rows={4}
                className="bg-card border-border"
              />
            ) : (
              <Input
                value={edits[f.key] ?? ""}
                onChange={(e) => setEdits((p) => ({ ...p, [f.key]: e.target.value }))}
                className="bg-card border-border"
              />
            )}
            <Button
              size="sm"
              className="mt-2"
              onClick={() => saveMutation.mutate({ key: f.key, value: edits[f.key] ?? "" })}
              disabled={saveMutation.isPending}
            >
              Save
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentEditor;
