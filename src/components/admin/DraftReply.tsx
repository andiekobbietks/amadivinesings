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

const MODEL = "Llama-3.2-1B-Instruct-q4f16_1-MLC";
let enginePromise: Promise<MLCEngine> | null = null;

type NativePromptSession = {
  prompt: (input: string) => Promise<string>;
  destroy?: () => void;
};
type NativePromptAPI = {
  availability: () => Promise<"available" | "downloadable" | "downloading" | "unavailable" | string>;
  create: () => Promise<NativePromptSession>;
};

const getNativePrompt = () =>
  (globalThis as typeof globalThis & { LanguageModel?: NativePromptAPI }).LanguageModel;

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

const promptText = (request: BookingRequest) => {
  const [system, user] = buildMessages(request);
  return `${system.content}\n\n${user.content}\n\nReturn only the email body. Never invent prices, dates or availability.`;
};

/** Chrome's native Prompt API uses Gemini Nano locally when the browser exposes it. */
const draftWithChromeAI = async (
  request: BookingRequest,
  onStatus: (message: string) => void,
): Promise<string | null> => {
  const api = getNativePrompt();
  if (!api) return null;

  try {
    onStatus("Checking Chrome's built-in Gemini Nano availability…");
    const availability = await api.availability();
    if (availability === "unavailable") {
      onStatus("Gemini Nano is unavailable here. Trying the WebGPU model…");
      return null;
    }

    if (availability === "downloadable" || availability === "downloading") {
      onStatus("Chrome Gemini Nano needs its on-device model. Chrome may download it now; this can take time and uses local device storage…");
    } else {
      onStatus("Using Chrome Gemini Nano locally…");
    }

    // This is only reached from the owner's explicit Draft a reply click.
    const session = await api.create();
    try {
      onStatus("Gemini Nano is drafting locally in Chrome…");
      const result = await session.prompt(promptText(request));
      return result.trim() || null;
    } finally {
      session.destroy?.();
    }
  } catch {
    onStatus("Chrome Gemini Nano could not start. Trying the WebGPU model instead…");
    return null;
  }
};

const draftWithWebLLM = async (
  request: BookingRequest,
  onProgress: (message: string) => void,
): Promise<string | null> => {
  const gpu = (navigator as Navigator & {
    gpu?: { requestAdapter: () => Promise<unknown> };
  }).gpu;
  if (!gpu || !(await gpu.requestAdapter())) {
    throw new Error("WebGPU is unavailable or no compatible adapter was found.");
  }

  const engine = await getEngine(onProgress);
  onProgress("Writing the draft locally with WebLLM…");
  const result = await engine.chat.completions.create({
    messages: buildMessages(request),
    temperature: 0.3,
    max_tokens: 300,
  });
  return result.choices[0]?.message?.content?.trim() || null;
};

const DraftReply = ({ request }: { request: BookingRequest }) => {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [approved, setApproved] = useState(false);

  const generate = async () => {
    setBusy(true);
    setApproved(false);
    setStatus("Checking local AI options…");

    try {
      let generated = await draftWithChromeAI(request, setStatus);
      if (!generated) {
        try {
          generated = await draftWithWebLLM(request, setStatus);
        } catch {
          setStatus("Neither Chrome Gemini Nano nor WebGPU could run. Preparing a local template instead…");
        }
      }

      setDraft(requireConfirmationPlaceholder(generated || templateDraft(request)));
      setStatus(
        generated
          ? "Draft created on this device. Booking details were not sent to an AI service. Review every detail before approval."
          : "A local template was prepared. No booking details were sent to an AI service.",
      );
    } catch {
      setDraft(templateDraft(request));
      setStatus("Local AI could not start. A safe template was prepared instead; no booking details were sent to an AI service.");
    } finally {
      setBusy(false);
    }
  };

  const canSend = canOpenReply(request, draft, approved);
  const openEmailDraft = () => {
    if (!canOpenReply(request, draft, approved)) return;
    window.location.href = mailtoFor(request, draft);
  };

  return (
    <div className="mt-4 space-y-3 border-t border-border pt-4">
      <Button size="sm" variant="secondary" onClick={generate} disabled={busy}>
        {busy ? "Preparing draft…" : draft ? "Redraft reply" : "Draft a reply"}
      </Button>

      <p className="text-xs text-muted-foreground">
        Local AI preference: Chrome Gemini Nano first, then WebLLM on WebGPU, then a template.
        Gemini Nano is only available in supported Chrome desktop environments. WebLLM downloads
        its model on first use and needs substantial available graphics memory. Your 8 GB Intel
        Iris Xe laptop is not guaranteed to run either model reliably. No cloud AI fallback is used.
      </p>

      {status && <p role="status" aria-live="polite" className="text-xs text-muted-foreground">{status}</p>}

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
