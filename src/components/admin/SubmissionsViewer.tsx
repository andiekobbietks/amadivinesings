import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import DraftReply from "./DraftReply";

const SubmissionsViewer = () => {
  const { data: submissions, isLoading } = useQuery({
    queryKey: ["style_submissions"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("style_submissions")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) return <p className="text-muted-foreground text-sm">Loading...</p>;

  return (
    <div>
      <h2 className="font-display text-2xl font-bold mb-6">Submissions</h2>
      {!submissions?.length ? (
        <p className="text-muted-foreground text-sm">No submissions yet.</p>
      ) : (
        <div className="space-y-4">
          {submissions.map((s) => (
            <div key={s.id} className="bg-card border border-border p-5 rounded">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-body font-semibold">{s.name}</p>
                  <p className="font-body text-xs text-muted-foreground">{s.email}</p>
                </div>
                <span className="font-body text-xs text-muted-foreground">
                  {new Date(s.created_at).toLocaleDateString()}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                <div>
                  <span className="text-muted-foreground text-xs">Service:</span>
                  <p className="font-body">{s.service}</p>
                </div>
                {s.instagram_handle && (
                  <div>
                    <span className="text-muted-foreground text-xs">Instagram:</span>
                    <p className="font-body">{s.instagram_handle}</p>
                  </div>
                )}
                {s.occasion && (
                  <div>
                    <span className="text-muted-foreground text-xs">Occasion:</span>
                    <p className="font-body">{s.occasion}</p>
                  </div>
                )}
              </div>
              <div>
                <span className="text-muted-foreground text-xs">Message:</span>
                <p className="font-body text-sm mt-1">{s.style_notes}</p>
              </div>
              <DraftReply request={s} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SubmissionsViewer;
