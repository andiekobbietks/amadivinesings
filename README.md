# Amadivine. — Anna's website

> Singer · Vocal coach · Linguist. *"Don't wait for perfect. Take the leap."*

The site for **Anna / Amadivine**. It covers vocal coaching, language coaching for singers and speakers, and her music and performances. Its structure follows coaching-method sites like the Cheryl Porter Method: a named method, a clear set of services, social proof and a booking form.

---

## 1. How we got here (project history)

| Stage | Commit / tag | What happened |
|---|---|---|
| 0 | `v0.1.0` = `4e396b6` | Remixed from the **TheGurlStylez** template (a fashion-stylist site with a hidden admin control panel, a booking form and social embeds). |
| 1 | `v0.1.1` = `0719859` | Fixed the missing login data so the hidden admin route works. |
| 2 | `v0.2.0` = `8f50109` | **Pivot to Amadivine.** Kept the same logic (public funnel → booking form → private control panel) and moved the content to music, languages and vocal coaching. Took the brand colours, fonts and Anna's photo from the brand kit. |
| 3 | `v1.0.0` = `a2edfd9` | The **"period." wordmark**, the brand documents added to the repo, this README and the release notes. |

Full notes: [`CHANGELOG.md`](CHANGELOG.md) · [`docs/releases/v1.0.0.md`](docs/releases/v1.0.0.md).

---

## 2. Brand sources (in this repo)

| File | Path | What it is |
|---|---|---|
| Photo & brand kit (PDF) | [`docs/brand/anna-photo-brand-kit.pdf`](docs/brand/anna-photo-brand-kit.pdf) | Anna's photography, colour palette and type. Source of truth for the design. |
| Brand case study (HTML) | [`docs/brand/amadivine-brand-case-study.html`](docs/brand/amadivine-brand-case-study.html) | Story, positioning and naming of "Amadivine". Open it in a browser. |

**How the brand kit was used**
1. Read both documents.
2. Sampled the palette and turned it into design tokens in `src/index.css`: aubergine/plum purples lead, sun orange is the accent, cream is the text colour.
3. Typefaces: **Anton** (display, uppercase) and **Poppins** (body).
4. Took Anna's portrait and the stage strip out of the PDF and uploaded them to Lovable's image hosting. The repo stores pointer files instead of the images: `src/assets/*.asset.json`.

### The wordmark: `Amadivine.`
**Ama + a diva + divine.** The bold full stop at the end is the American "*period.*", the mic-drop said after something that needs no follow-up. It carries the performer's sass, the same confidence Anna teaches to singers and thought leaders once they have control of their voice.

- Code: `src/components/Wordmark.tsx` · styles: `.period-dot` in `src/index.css`.
- The dot sits close to the final **E** (`0.04em`), is `0.16em` wide and solid cream, the colour of "Ama".

---

## 3. Data during the prototype stage

The project is at an early **technology readiness level (TRL)**, so the data setup is kept simple and easy to replace:

- **Client-side content (no server needed):** all marketing copy (services, method pillars, stages, timeline) is in `src/content/site.ts` and is bundled into the app. The pages and the booking form read from that one file. Editing copy means editing that file and redeploying.
- **Hosted prototype backend:** booking requests, the admin sign-in and the editable About text currently run on **Lovable Cloud** (a managed Postgres + Auth service, Supabase-compatible). Only a few files use it: `src/hooks/useAuth.tsx`, `src/components/BookingForm.tsx`, `src/components/EmbedGallery.tsx` and `src/components/admin/*`.
- **Backend decision is still open:** once the site reaches the right TRL, Anna will choose **Firebase or Supabase**, **self-hosted or managed**, and where it is hosted. To switch, only the files listed above need a new data layer. The pages themselves don't change.

---

## 4. Routes

| Path | Access | Purpose |
|---|---|---|
| `/` | Public | Home: hero, method, services, booking |
| `/coaching` | Public | Coaching & courses |
| `/music` | Public | Music & performances |
| `/about` | Public | Anna's story |
| hidden knock → gate → `/admin` | Owner only | Control panel (content, bookings) |

## 5. Draft replies (control panel)
Each booking request has **Draft a reply**. A small Llama 3.2 1B model runs in the browser through WebGPU/WebAssembly (WebLLM) on the owner's own laptop, including Intel Iris Xe graphics. No NVIDIA card or server is needed, and no request data leaves the device. The first run downloads about 900 MB once. It only uses the confirmed services in `src/content/site.ts` and marks unknowns as `[Anna to confirm]`. Sending stays locked until the owner ticks approval and has replaced every placeholder, then the owner's own email app opens. If the browser has no WebGPU, a template draft is used.

## 6. Stack
React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Framer Motion · React Router · TanStack Query · Zod.

```bash
npm install
npm run dev
```

## 7. Releases & reverting
Step-by-step tagging guide: [`docs/releases/RELEASING.md`](docs/releases/RELEASING.md).

- Every stage has its own commit. Milestones get a tag like `v1.0.0`.
- To make a GitHub Release: **GitHub → Releases → Draft a new release**, pick the tag and paste in `docs/releases/<version>.md`.
- To go back to a version: `git checkout v1.0.0`. You can also use **History** in the Lovable editor.
- Reverting code does not roll back data in the backend.

© Amadivine. All rights reserved.
