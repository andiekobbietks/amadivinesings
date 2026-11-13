# Amadivine. | Anna's artiste, coaching and music website

> Singer · Vocal coach · Linguist. *“Don't wait for perfect. Take the leap.”*

Amadivine is Anna's artiste name and the home of her vocal coaching, language work and live music. The brand combines the confidence of a performer with a welcoming teaching practice: helping singers, speakers and thought leaders develop vocal control, confidence and presence.

The site takes inspiration from the clear service-led structure of coaching and performer websites such as Cheryl Porter Method, while keeping Anna's own story, services, visual identity and voice.

## Project history and Semantic Versioning

This project uses [Semantic Versioning](https://semver.org/) for named milestones. The version history began before the public-facing Amadivine identity:

| Version | Checkpoint commit | Milestone |
|---|---|---|
| `v0.1.0` | `4e396b6` | Original remix of TheGurlStylez starter |
| `v0.1.1` | `0719859` | Login-data fix for the hidden owner area |
| `v0.2.0` | `8f50109` | Repositioned and rebuilt as Anna's Amadivine website |
| `v1.0.0` | `3319552` | “Period.” brand milestone, source documents, README, release notes and project North Star |
| `v1.1.0` | To be assigned after validation | Booking reply drafts, explicit approval gate, refined wordmark dot, and owner-entry access update |

### Why the v1.0.0 checkpoint is 3319552

Two adjacent commits share the same “v1.0.0 Period.” commit description. They are not identical snapshots:

- `a2edfd91d7d3262c7a373accde6a9c243d61101d` is the original brand/documentation milestone.
- `3319552e6535e4185f3cdf6a91eb3d148933653f` is exactly one commit later and adds `.lovable/north-star/north-star.md`.

The later commit contains the earlier milestone plus the project's stated goal and success measure. It is therefore the complete v1.0.0 checkpoint used by the release guide. This relationship was verified by comparing the two commits.

See [CHANGELOG.md](CHANGELOG.md), [v1.0.0 release notes](docs/releases/v1.0.0.md), and [release and rollback guide](docs/releases/RELEASING.md).

## Brand sources and how the site was made

The original source material is preserved in the repository:

| Asset | Repository path | Purpose |
|---|---|---|
| Anna's photo and brand kit | [`docs/brand/anna-photo-brand-kit.pdf`](docs/brand/anna-photo-brand-kit.pdf) | Original photography, palette, typography and visual direction |
| Brand case study | [`docs/brand/amadivine-brand-case-study.html`](docs/brand/amadivine-brand-case-study.html) | Brand story, positioning and naming rationale |

The site began as a remix of **TheGurlStylez**, a fashion-stylist website. The work retained the useful product flow (public website → enquiry/booking form → private owner control panel) but replaced the fashion-specific content and identity with Anna's music, vocal coaching and language work.

The brand kit informed the visual system:
- Aubergine and plum form the main backgrounds and surfaces.
- Cream is the principal text colour and the colour of “Ama”.
- Sun orange is the accent, with orchid used in the wider palette.
- Anton is used for display typography; Poppins is used for body copy.
- Anna's portrait and stage imagery were taken from the supplied brand material and added to the site through Lovable's image hosting. The source PDF remains in this repository; the website uses the associated hosted image assets.

### The wordmark: Amadivine.

**Ama + a diva + divine.** The final full stop is intentional. In the American colloquial sense, “period.” means the statement is complete: no qualification, no follow-up, mic dropped. It gives the artiste name its performer confidence and a little sass. That confidence is also part of the teaching proposition: helping people gain control of their vocal ability and communicate with presence.

The dot is a solid cream mark, close to the final E, deliberately smaller than the original animated version. It does not colour-cycle.

- Component: `src/components/Wordmark.tsx`
- Styling: `.period-dot` in `src/index.css`

## Prototype architecture and data handling

This is an intentionally staged prototype. The website does **not** yet commit the project to Firebase or Supabase as the final production backend. Anna will decide whether the eventual service is Firebase or Supabase, self-hosted or managed, and where it should run when the project reaches an appropriate technology readiness level (TRL).

It is important to distinguish three different data paths:

### 1. Website content is client-side

Public marketing content (services, method pillars, stages and story timeline) is defined in `src/content/site.ts`, imported by the React pages and bundled into the browser application. This content is not fetched from a content-management database at runtime. A copy change is made in the source and requires a new build/deployment.

### 2. Booking submissions and owner authentication use the current prototype backend

The booking form writes submissions to the `style_submissions` table through the Supabase-compatible client in `src/integrations/supabase/client.ts`. The owner area uses the same authentication/data integration and role check. In the current Lovable prototype this is backed by Lovable Cloud's managed service. The app therefore is **not** a fully client-only booking system: booking records and authentication are persisted by the configured backend.

The backend boundary is intentionally concentrated in the booking form, authentication hook, gallery and admin components. This makes a later data-layer decision more contained, but does not mean that changing providers is automatic or requires no migration work.

### 3. Optional reply drafting runs locally in the browser

The admin reply helper uses WebLLM and WebGPU to run a small language model on the owner's device when the browser and graphics adapter support it. It does not call a hosted generative-AI API. The model files must be downloaded the first time. The selected Llama 3.2 1B q4f16_1 model is listed by WebLLM as requiring about 879 MB of GPU memory before browser/runtime overhead. Integrated graphics share system memory, so performance and compatibility are not guaranteed on every 8 GB laptop or Intel Iris Xe configuration. A device showing only about 570 MB free memory is below that stated GPU-memory requirement. WebLLM uses WebGPU, not OpenVINO. If WebGPU or model initialisation fails, the app creates a deterministic text template instead.

Booking details are read by the authenticated admin interface and passed to the local model in the browser. The model files are downloaded separately; the booking content is not sent to an external AI inference service by this feature. The reply is only a draft. Anna must edit/review it, resolve every `[Anna to confirm]` marker and explicitly approve before the browser opens a pre-addressed `mailto:` message in her email application. The website does not send the email itself.

## On-device AI providers

The booking-reply assistant prefers Chrome's built-in Prompt API (Gemini Nano) when the browser exposes it, then falls back to the existing WebLLM Llama 3.2 1B WebGPU model, and finally to a deterministic local template. A separate **Test LiteRT-LM (experimental)** control lets the owner explicitly benchmark Google's browser LLM runtime with Gemma 4 E2B; it is not automatically downloaded or inserted into the fallback chain because of its larger memory and model-download requirements. No hosted inference fallback is used. Provider limitations, privacy boundaries and a repeatable model benchmark plan are documented in [docs/ai/ON_DEVICE_AI.md](docs/ai/ON_DEVICE_AI.md). Gemini Nano is not available on every Chrome/device combination, and these local models do not claim parity with a large hosted Gemini model.

## Owner access (prototype)

The hidden keyboard knock is `amadivine2026`. It opens the `/e` gate. The secondary gate passphrase is currently `AmaDivine!Voice-2026-Period`. After passing that gate, sign in with the authorised owner's Supabase email/password; the account must have the `admin` role. The keyboard knock and client-side passphrase are concealment/convenience only, not security boundaries: their logic and password hash ship in browser code and can be inspected or bypassed. Protect real access with Supabase authentication, server-side policies/RLS and the admin-role check. Change the gate passphrase by generating a new SHA-256 digest and updating `HASH` in `src/pages/Gate.tsx`; never reuse the owner's Supabase password.

## Pages and routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Home, services, method, social proof and booking |
| `/coaching` | Public | Vocal coaching and courses |
| `/music` | Public | Music and performances |
| `/about` | Public | Anna's story |
| Hidden knock → gate → `/admin` | Owner | Control panel and booking requests |

## Technology stack

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Framer Motion · React Router · TanStack Query · Zod · Supabase-compatible client · WebLLM (optional, local WebGPU inference).

## Local development

```bash
npm install
npm run dev
```

Available checks are defined in `package.json`:

```bash
npm test
npm run lint
npm run build
```

## Releases, checkpoints and rollback

The release guide documents how to tag the historical checkpoints and create GitHub Releases using the notes stored in `docs/releases/`.

- Use a Git tag to identify a milestone commit. A tag is a pointer to a specific commit; it does not change when later commits are added.
- Use a branch for ongoing work and a release tag for a stable milestone.
- To inspect a checkpoint: `git show --stat <tag>`.
- To restore a working tree to a checkpoint: `git switch --detach <tag>` (inspection only) or create a new recovery branch with `git switch -c recovery/<name> <tag>`.
- A code rollback does not roll back records already stored in the backend.

Do not tag v1.1.0 until its tests, build and visual checks have been completed and the selected commit has been reviewed.

© Amadivine. All rights reserved.
