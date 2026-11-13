import { useState } from "react";
import type { MLCEngine } from "@mlc-ai/web-llm";
import {
  buildMessages,
  canOpenReply,
  mailtoFor,
  requireConfirmationPlaceholder,
  templateDraft,
  type BookingRequest,
} from "@/lib/replyDraft";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

// This model is in WebLLM's prebuilt model list and runs through WebGPU, not OpenVINO.
const MODEL = "Llama-3.2-1B-Instruct-q4f16_1-MLC";
let enginePromise: Promise<MLCEngine> | null = null;

const getEngine = (onProgress: (message: string) => void) => {
  if (!enginePromise) {
    enginePromise = import("@mlc-ai/web-llm")
      .then(({ CreateMLCEngine }) =>
        CreateMLCEngine(MODEL, {
          initProgressCallback: (progress) => onProgress(progress.text),
        }),
      )
      .catch((error) => {
        enginePromise = null;
        throw error;
      });
  }
  return enginePromise;
};

const DraftReply = ({ request }: { request: BookingRequest }) => {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [approved, setApproved] = useState(false);

  const generate = async () => {
    setBusy(true);
    setApproved(false);
    setStatus("Checking whether this browser can run the on-device model…");

    try {
      const gpu = (navigator as Navigator & {
        gpu?: { requestAdapter: () => Promise<unknown> };
      }).gpu;
      if (!gpu || !(await gpu.requestAdapter())) {
        throw new Error("WebGPU is unavailable or no compatible adapter was found.");
      }

      const engine = await getEngine(setStatus);
      setStatus("Writing the draft on this device…");
      const result = await engine.chat.completions.create({
        messages: buildMessages(request),
        temperature: 0.3,
        max_tokens: 300,
      });
      const generated = result.choices[0]?.message?.content?.trim();
      setDraft(requireConfirmationPlaceholder(generated || templateDraft(request)));
      setStatus(
        generated
          ? "Draft generated on this device. Booking details were not sent to an AI service."
          : "The model returned no draft, so a template was used.",
      );
    } catch {
      setDraft(templateDraft(request));
      setStatus(
        "The on-device model could not start. A safe template was used instead; no booking details were sent to an AI service.",
      );
    } finally {
      setBusy(false);
    }
  };

  const canSend = canOpenReply(request, draft, approved);
  const openEmailDraft = () => {
    // Keep the approval rule in the event handler as well as the disabled UI state.
    if (!canOpenReply(request, draft, approved)) return;
    window.location.href = mailtoFor(request, draft);
  };

  return (
    <div className="mt-4 space-y-3 border-t border-border pt-4">
      <Button size="sm" variant="secondary" onClick={generate} disabled={busy}>
        {busy ? "Preparing draft…" : draft ? "Redraft reply" : "Draft a reply"}
      </Button>

      <p className="text-xs text-muted-foreground">
        On-device AI is optional. This model requires about 879 MB of GPU memory before browser
        and runtime overhead; integrated graphics share system memory. Your available memory,
        browser and driver must be sufficient. The first use downloads model files (hundreds of
        MB or more). An 8 GB laptop or Intel Iris Xe is not guaranteed to run it, and a snapshot
        showing only 570 MB free is below the model's stated GPU-memory requirement. Use a
        supported, up-to-date Chrome or Edge browser on a secure origin. If it cannot run, a
        local template is used instead.
      </p>

      {status && <p role="status" className="text-xs text-muted-foreground">{status}</p>}

      {draft && (
        <>
          <Textarea
            aria-label="Reply draft"
            rows={8}
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              setApproved(false);
            }}
          />

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={approved}
              onChange={(event) => setApproved(event.target.checked)}
            />
            I've read this draft and approve opening it in my email app
          </label>

          <Button size="sm" disabled={!canSend} onClick={openEmailDraft}>
            Open in my email app
          </Button>

          {!canSend && (
            <p className="text-xs text-sun">
              {draft.match(/\[\s*Anna\s+to\s+confirm\s*\]/i)
                ? "Replace every [Anna to confirm] placeholder, then review and approve the draft."
                : !approved
                  ? "Review the reply and tick approval before opening your email app."
                  : "A valid customer email address and a non-empty reply are required."}
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default DraftReply;
