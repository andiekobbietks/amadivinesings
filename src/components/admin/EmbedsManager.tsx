import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useState } from "react";
import { Trash2, Plus, Star } from "lucide-react";

const EmbedsManager = () => {
  const queryClient = useQueryClient();
  const [newUrl, setNewUrl] = useState("");
  const [newPlatform, setNewPlatform] = useState<"instagram" | "tiktok" | "pinterest">("instagram");
  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType] = useState("post");

  const { data: embeds, isLoading } = useQuery({
    queryKey: ["social_embeds"],
    queryFn: async () => {
      const { data, error } = await supabase.from("social_embeds").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const addMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("social_embeds").insert({
        embed_url: newUrl.trim(),
        platform: newPlatform,
        embed_type: newType,
        title: newTitle.trim() || null,
        sort_order: (embeds?.length ?? 0) + 1,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["social_embeds"] });
      setNewUrl("");
      setNewTitle("");
      toast.success("Embed added!");
    },
    onError: () => toast.error("Failed to add"),
  });

  const toggleFeatured = useMutation({
    mutationFn: async ({ id, featured }: { id: string; featured: boolean }) => {
      const { error } = await supabase.from("social_embeds").update({ featured: !featured }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["social_embeds"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("social_embeds").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["social_embeds"] });
      toast.success("Deleted!");
    },
  });

  if (isLoading) return <p className="text-muted-foreground text-sm">Loading...</p>;

  return (
    <div>
      <h2 className="font-display text-2xl font-bold mb-6">Social Embeds Manager</h2>

      <div className="space-y-3 mb-8">
        {embeds?.map((e) => (
          <div key={e.id} className="flex items-center gap-4 bg-card border border-border p-4 rounded">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-body text-xs uppercase tracking-wider text-primary">{e.platform}</span>
                {e.featured && <Star size={12} className="text-primary fill-primary" />}
              </div>
              <p className="font-body text-sm mt-1">{e.title || e.embed_url}</p>
              <p className="font-body text-xs text-muted-foreground truncate">{e.embed_url}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => toggleFeatured.mutate({ id: e.id, featured: e.featured })}>
              <Star size={16} className={e.featured ? "text-primary fill-primary" : "text-muted-foreground"} />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(e.id)}>
              <Trash2 size={16} className="text-destructive" />
            </Button>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border p-4 rounded space-y-3 max-w-lg">
        <h3 className="font-body text-sm font-semibold">Add Embed</h3>
        <select
          value={newPlatform}
          onChange={(e) => setNewPlatform(e.target.value as "instagram" | "tiktok" | "pinterest")}
          className="w-full bg-background border border-border px-3 py-2 rounded text-sm"
        >
          <option value="instagram">Instagram</option>
          <option value="tiktok">TikTok</option>
          <option value="pinterest">Pinterest</option>
        </select>
        <select
          value={newType}
          onChange={(e) => setNewType(e.target.value)}
          className="w-full bg-background border border-border px-3 py-2 rounded text-sm"
        >
          <option value="post">Post</option>
          <option value="reel">Reel</option>
          <option value="board">Board</option>
          <option value="pin">Pin</option>
          <option value="video">Video</option>
        </select>
        <Input placeholder="URL" value={newUrl} onChange={(e) => setNewUrl(e.target.value)} className="bg-background" />
        <Input placeholder="Title (optional)" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="bg-background" />
        <Button onClick={() => addMutation.mutate()} disabled={!newUrl || addMutation.isPending}>
          <Plus size={16} /> Add Embed
        </Button>
      </div>
    </div>
  );
};

export default EmbedsManager;
