# Vocal companion v1 — preserved baseline

Captured 21 December 2026, before v2 changes. Source checkpoint: `936131e`.

## Annotated screen overview

![Annotated v1 screen overview](screenshots/companion-v1/annotated-overview.png)

1. **Daily practice:** seven-day example streak, illustrative week checkmarks, warm-up completion toggle. Values are synthetic, not a stored practice history.
2. **Pitch guide:** C4/D4/E4 selection, simulated cents value and static SVG pitch trace. Run/Pause changes example state; no sound is analysed.
3. **Idea shelf:** generated waveform bars, a 30-second concept label, and a sample save interaction. No actual recording, rolling audio buffer or export.

## Captures

- [Desktop viewport, 1280 × 1800](screenshots/companion-v1/desktop.png)
- [Mobile viewport, 390 × 844](screenshots/companion-v1/mobile.png)
- [Practice screen](screenshots/companion-v1/practice.png)
- [Pitch screen](screenshots/companion-v1/pitch.png)
- [Capture screen](screenshots/companion-v1/capture.png)

Screenshots are captured from the running website, at 2× pixel density. They are not generated illustrations.

## Implementation and design

`Studio.tsx` provides the marketing page and external screen tabs. `CompanionPhone.tsx` provides all three interactive screens using React state, HTML, the shared Button and Lucide icons. The phone is 290px wide, with a 44px corner radius, dark frame, decorative island, status bar and home indicator. CSS lives in `src/index.css`.

The brand uses Anton headings, Poppins body text, aubergine/plum/orchid surfaces, orange accents and cream text. These are semantic site tokens, not an Expo theme.

## Exact source archive and rollback

Read-only copies of the three relevant source files live under [checkpoints/companion-v1](checkpoints/companion-v1/), with `.txt` suffixes so they are not compiled. Full site history remains at commit `936131e`. To restore only the companion implementation in a Git working copy:

```sh
git restore --source=936131e -- src/components/CompanionPhone.tsx src/pages/Studio.tsx src/index.css
```

Restoring the stylesheet also restores its other styles to that checkpoint. This does not roll back Lovable Cloud data or publish the website.

## Boundary for v2

V2 refines the hardware-like frame, system-style details, simulated island activity, tactile transitions and navigation. It remains an explicitly labelled web prototype, not React Native, an iOS emulator, Expo Go or a specified Expo SDK release. Do not apply a false Expo Go/SDK badge.
