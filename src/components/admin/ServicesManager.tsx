import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useState } from "react";
import { Trash2, Plus } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

const ServicesManager = () => {
  const queryClient = useQueryClient();
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newFeatures, setNewFeatures] = useState("");

  const { data: services, isLoading } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const { data, error } = await supabase.from("services").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const addMutation = useMutation({
    mutationFn: async () => {
      const features = newFeatures.split(",").map((f) => f.trim()).filter(Boolean);
      const { error } = await supabase.from("services").insert({
        title: newTitle.trim(),
        price: newPrice.trim(),
        features: JSON.parse(JSON.stringify(features)),
        sort_order: (services?.length ?? 0) + 1,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
      setNewTitle("");
      setNewPrice("");
      setNewFeatures("");
      toast.success("Service added!");
    },
    onError: () => toast.error("Failed to add"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("services").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
      toast.success("Deleted!");
    },
  });

  if (isLoading) return <p className="text-muted-foreground text-sm">Loading...</p>;

  return (
    <div>
      <h2 className="font-display text-2xl font-bold mb-6">Services Manager</h2>

      {/* Existing services */}
      <div className="space-y-3 mb-8">
        {services?.map((s) => (
          <div key={s.id} className="flex items-center gap-4 bg-card border border-border p-4 rounded">
            <div className="flex-1">
              <p className="font-body font-semibold text-sm">{s.title}</p>
              <p className="font-body text-xs text-muted-foreground">{s.price}</p>
              <p className="font-body text-xs text-muted-foreground mt-1">
                {(s.features as string[])?.join(", ")}
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(s.id)}>
              <Trash2 size={16} className="text-destructive" />
            </Button>
          </div>
        ))}
      </div>

      {/* Add new */}
      <div className="bg-card border border-border p-4 rounded space-y-3 max-w-lg">
        <h3 className="font-body text-sm font-semibold">Add Service</h3>
        <Input placeholder="Title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="bg-background" />
        <Input placeholder="Price (e.g. From £75)" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="bg-background" />
        <Input placeholder="Features (comma separated)" value={newFeatures} onChange={(e) => setNewFeatures(e.target.value)} className="bg-background" />
        <Button onClick={() => addMutation.mutate()} disabled={!newTitle || !newPrice || addMutation.isPending}>
          <Plus size={16} /> Add
        </Button>
      </div>
    </div>
  );
};

export default ServicesManager;
