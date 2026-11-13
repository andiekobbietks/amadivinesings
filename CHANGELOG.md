# Changelog

This project follows [Semantic Versioning](https://semver.org/) (MAJOR.MINOR.PATCH). Versions describe project milestones, not the current deployment status.

## v1.1.0 — in progress, not yet released
- Replace the hidden keyboard knock with `amadivine2026` and reset the secondary owner-entry passphrase. This is a convenience gate only; Supabase authentication and the admin role remain the actual access controls.
- Add browser-local reply drafting to each booking request in the owner control panel, using WebLLM/WebGPU where supported and a deterministic template fallback.
- Require an explicit owner approval and removal of every `[Anna to confirm]` placeholder before opening a pre-addressed email draft.
- Harden reply prompts and tests; document the model's approximately 879 MB GPU-memory requirement plus runtime overhead, without promising that every Intel Iris Xe or 8 GB device can run it.
- Refine the Amadivine. full stop: smaller, close to the E, solid cream, with no colour cycling.
- Update project and release documentation.

## v1.0.0 — 2026-11-13 · “Period.” · checkpoint `3319552`
- Establish the Amadivine. wordmark and original animated colour-cycling “period.” concept.
- Add the brand kit PDF and case study to `docs/brand/`.
- Document the project history, prototype data model and release process.
- Add the project North Star in `.lovable/north-star/north-star.md`.
- The complete checkpoint is `3319552`; its parent `a2edfd9` contains the same milestone before the North Star file was added.

## v0.2.0 — Pivot to Amadivine · `8f50109`
- Rebuild the TheGurlStylez remix as Anna's website for vocal coaching, language work, music and performances.
- Apply the supplied brand direction, photography and stage imagery.

## v0.1.1 — Login fix · `0719859`
- Fix the missing login data for the hidden owner area.

## v0.1.0 — Remix baseline · `4e396b6`
- Establish the initial TheGurlStylez remix and its public funnel, booking form and private control-panel structure.
