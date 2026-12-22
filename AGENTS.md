- Marketing copy lists (services, method pillars, stages, timeline) live in src/content/site.ts so pages and the booking form share one source.
- Wordmark lives in src/components/Wordmark.tsx (dot styled by .period-dot in index.css); use it everywhere the brand name is shown as a logo.
- Backend access is confined to useAuth, BookingForm, EmbedGallery and admin/* so the prototype backend can be swapped without touching pages.
- Events use shared content in src/content/site.ts and URL-backed filters; Driver.js is scoped to the events page and destroyed on unmount to prevent overlays leaking between routes.

- Browser-local companion inference runs in a dedicated module worker with Transformers.js; keep the experimental playground separate from the synthetic Studio previews to avoid conflating model feedback and validated pedagogy.
