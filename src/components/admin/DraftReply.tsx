import { useState } from "react";
import type { MLCEngine } from "@mlc-ai/web-llm";
import { buildMessages, mailtoFor, templateDraft, type BookingRequest } from "@/lib/replyDraft";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

// Small Llama that fits 8 GB laptops with Intel Iris Xe via WebGPU; runs fully on-device.
const MODEL = "Llama-3.2-1B-Instruct-q4f16_1-MLC";
let enginePromise: Promise<MLCEngine> | null = null;
const getEngine = (onProgress: (t: string) => void) => {
  if (!enginePromise) {
    enginePromise = import("@mlc-ai/web-llm").then(({ CreateMLCEngine }) =>
      CreateMLCEngine(MODEL, { initProgressCallback: (p) => onProgress(p.text) }),
    );
    enginePromise.catch(() => (enginePromise = null));
  }
  return enginePromise;
};

const DraftReply = ({ request }: { request: BookingRequest }) => {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [approved, setApproved] = useState(false);

  const generate = async () => {
    setBusy(true); setApproved(false);
    try {
      if (!("gpu" in navigator)) throw new Error("no-webgpu");
      const engine = await getEngine(setStatus);
      setStatus("Writing draft on this device…");
      const res = await engine.chat.completions.create({ messages: buildMessages(request), temperature: 0.6, max_tokens: 300 });
      setDraft(res.choices[0]?.message?.content?.trim() || templateDraft(request));
      setStatus("Drafted on this device. Nothing left your laptop.");
    } catch {
      setDraft(templateDraft(request));
      setStatus("On-device AI unavailable in this browser, so a template draft was used. Try Chrome or Edge.");
    } finally { setBusy(false); }
  };

  return (
    <div className="mt-4 space-y-3 border-t border-border pt-4">
      <Button size="sm" variant="secondary" onClick={generate} disabled={busy}>
        {busy ? "Drafting…" : draft ? "Redraft reply" : "Draft a reply"}
      </Button>
      {status && <p className="text-xs text-muted-foreground">{status}</p>}
      {draft && (
        <>
          <Textarea rows={8} value={draft} onChange={(e) => { setDraft(e.target.value); setApproved(false); }} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={approved} onChange={(e) => setApproved(e.target.checked)} />
            I've read this and approve sending it
          </label>
          <Button size="sm" disabled={!approved || draft.includes("[Anna to confirm]")} asChild={approved && !draft.includes("[Anna to confirm]")}>
            {approved && !draft.includes("[Anna to confirm]")
              ? <a href={mailtoFor(request, draft)}>Send in my email app</a>
              : <span>Send in my email app</span>}
          </Button>
          {draft.includes("[Anna to confirm]") && <p className="text-xs text-sun">Replace every [Anna to confirm] before sending.</p>}
        </>
      )}
    </div>
  );
};
export default DraftReply;
