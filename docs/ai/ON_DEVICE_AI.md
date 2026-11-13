# On-device AI architecture

## Purpose

Booking-reply drafting is an optional owner-side convenience. It must never prevent the owner from viewing or responding to a booking manually. The feature must not send booking details to a hosted AI service, and it must never send an email automatically.

## Provider order

The prototype currently attempts these providers in order:

1. **Chrome Prompt API (Gemini Nano)** — feature-detected through `globalThis.LanguageModel`. The provider is only attempted when Chrome exposes the API. Model availability is checked at runtime; a successful API check does not guarantee sufficient quality for every enquiry. The browser may need to download its model on first use.
2. **WebLLM / Llama 3.2 1B** — loaded lazily only if Chrome's native provider is unavailable or fails. It uses WebGPU and downloads model assets on first use. Device memory, browser and driver constraints can make it unavailable, especially on integrated graphics and 8 GB systems.
3. **Deterministic template** — used if neither local model can run. This keeps the booking workflow available without AI.

There is deliberately **no cloud fallback**, API key, remote inference endpoint, Firebase AI Logic, or external model provider in this feature.

## Privacy and approval boundary

- Booking request fields are read by the authenticated owner interface and passed to the selected in-browser model.
- Inference runs in the browser. Model assets may be downloaded from the relevant model distribution infrastructure, but the booking text is not sent to a hosted inference API by this feature.
- The prompt includes only the customer request fields and published service facts. Customer-supplied text is explicitly treated as untrusted input.
- Unknown prices, dates, availability, lesson formats and commitments must not be invented. The draft must retain `[Anna to confirm]` for details Anna has not confirmed.
- The owner must edit/review the draft, replace every confirmation marker, tick the approval checkbox and explicitly open a pre-addressed `mailto:` draft.
- The website does not send the email.

These controls are product safeguards, not a substitute for owner review. Small local models can still hallucinate or misunderstand a request.

## Browser and device requirements

### Chrome Prompt API

The Prompt API is a Chrome browser capability, not a general web standard supported by every browser. It requires a compatible desktop Chrome version, supported OS/device configuration, sufficient storage and a downloaded browser-managed model. Availability must be queried at runtime. DevTools flags or a successful console test on localhost do not prove the API will be enabled for every visitor or on the production origin.

Official documentation:
- [Chrome built-in AI overview and requirements](https://developer.chrome.com/docs/ai/get-started)
- [Chrome Prompt API](https://developer.chrome.com/docs/ai/prompt-api)
- [Chrome on-device model status](chrome://on-device-internals)

The native API is best treated as a convenient local provider, not as an assertion that every device can run Gemini Nano. Current published Chrome requirements include substantial local storage and either a sufficiently capable GPU or a CPU/RAM configuration. Check the current official documentation because requirements and API signatures evolve.

### WebLLM

WebLLM uses WebGPU in the browser. The current Llama 3.2 1B quantised model is relatively small, but its memory requirement is only part of the total browser/runtime footprint. Integrated graphics share system memory. An 8 GB machine, particularly with little free memory, may fail to initialise the model or may be too slow for practical use.

### LiteRT.js, Granite and Liquid AI

These are candidates for a future measured evaluation, not enabled providers in this build:

- **LiteRT.js** is a browser inference runtime using WebAssembly and hardware acceleration paths. It requires a compatible model artifact and tested text-generation implementation. It is not a drop-in loader for arbitrary GGUF files.
- **Granite** model availability does not imply browser compatibility. A suitable small model must have a browser-compatible format, tokenizer, licence and runtime path, then pass quality and memory testing.
- **Liquid AI** models likewise need a compatible distributable artifact and a supported browser runtime. Native/mobile model packaging cannot be assumed to work directly in a browser.
- Other candidates should be evaluated on the same task set and hardware rather than selected by parameter count or marketing claims.

No provider should be added until the model can be loaded reproducibly in a clean browser profile without a server inference endpoint.

## Benchmark plan

Test on clean profiles and record the exact browser version, OS, CPU, GPU, RAM and driver.

| Metric | What to record |
|---|---|
| Availability | API/runtime capability result and reason for failure |
| Download | Model artifact size, network bytes and first-use download time |
| Cold start | Time from user click to first generated token |
| Warm start | Time to first token on subsequent drafts |
| Latency | Total generation time and tokens/second where measurable |
| Memory | Peak process/system memory and GPU memory where observable |
| Quality | Accuracy, tone, unsupported claims, placeholder retention |
| Reliability | 10 repeated runs, crash rate, timeout rate and fallback rate |
| Privacy | Confirm no booking content is sent to inference endpoints |

Use a fixed, anonymised test set covering coaching enquiries, language lessons, performance bookings, prompt-injection attempts, missing prices/dates and ambiguous requests. Score factual correctness and safety before style.

## Current status

Gemini Nano and WebLLM are attempted as local providers, with deterministic templates as fallback. LiteRT.js, Granite and Liquid AI remain research candidates pending compatible model selection and repeatable benchmarks. This prototype is not claiming parity with a large hosted Gemini model.
