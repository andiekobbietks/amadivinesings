# Events experience: research and adaptation

Reference reviewed: https://www.afroletics.com/events on 19 December 2026. Page text, screenshot, rendered HTML and the linked `events.js` were inspected. The linked instructor-training page was also reviewed to understand the online alternative.

## What the reference actually does

- Leads with a photographic stage/community introduction and a “next event” anchor.
- Presents upcoming dates with event type, location, status and an action. The observed FIBO 2027 entry links to Instagram for updates, not an on-site ticket checkout.
- Offers online instructor training and free workouts when live attendance is not possible.
- Sends hosting requests through an email link.
- Uses a photographic archive to establish prior experience. Desktop initially hides entries after the eighth tile; “Show all past events” expands it. Smaller screens use a horizontally scrolling rail.
- At page load, compares each event’s end date with the current day, moves expired events into the archive, updates the next-event anchor and reveals an empty state when needed.
- Uses reduced-motion-aware anchor scrolling, button states and image transitions. Its mobile navigation is a disclosure menu.
- The inspected event-specific script does not implement a guided tutorial or an automatic event popup. These are additions requested for Anna, not features copied from the reference.

## Anna’s adaptation

Anna’s page uses the existing PageShell, Wordmark, shared content module, brand tokens, links and accessible dialog primitive. It retains Anton and Poppins, purple-led surfaces and orange accents rather than importing Afroletics’ black/white/green identity, photos, contact addresses, pricing, certificates or business claims.

The flow is: invitation → upcoming dates → searchable musical journey → coaching alternative → hosting enquiry → share link. Home has a click-open preview; Music, navigation and footer link to `/events`. No automatic interruption or automatic tour runs. Anna’s choice about an arrival popup is pending.

No upcoming dates, prices, venues or ticket links were fabricated. Existing career highlights are explicitly undated. `scheduledEvents` in `src/content/site.ts` is the only place to add Anna-approved public dates; include ISO start/end dates and optional HTTPS ticket links. Expired dated events automatically join the archive when the page renders. UK calendar dates govern rollover. Search and experience filters are shareable URL parameters.

The hosting action uses the existing performance enquiry path. This work does not change submission delivery, add a mailing list, sell tickets or claim a booking is confirmed. The previously discussed 48-example booking autofiller is not part of this change.

## Driver.js walkthrough

Driver.js is integrated directly with the React events page; no second router or wrapper library is required. Its documentation was read at https://driverjs.com/docs/configuration and the installed package types were checked.

Seven steps explain discovery, filters, confirmed dates, the archive, coaching, hosting and sharing. The tour has progress, Next/Back/Finish, close/Escape and keyboard controls. It respects reduced motion, can be replayed, restores focus to its launcher and is destroyed when the page unmounts. Tours never start on their own and no visitor progress is stored or transmitted.

## Discovery and traffic: what this can and cannot promise

Navigation, Home and Music links make the page easier to find. Searchable highlights, hosting calls to action and copying filtered URLs give people reasons to explore and share. An events-specific title/description and a sitemap entry support discovery, but are not a promise of search ranking or additional traffic. The app remains a client-rendered prototype; a future search-focused iteration may need prerendered event detail pages.

When Anna supplies confirmed events, add original event descriptions and genuine ticket links, then consider individual event URLs and valid Event structured data. Do not mark undated career highlights as upcoming Event schema. Compare real visits and enquiries before claiming that the walkthrough or events page improves conversions.

## Still needed from Anna

Confirmed event names, start/end dates, venues, ticket URLs and permission to use any event photography. No event-specific photos were invented, borrowed or generated. Confirmation of whether an automatic homepage invitation is desired is also pending.