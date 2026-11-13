

## Plan: OSINT-Proof Admin Access

### Problem
In a React SPA, all route paths exist in the JavaScript bundle. Anyone can inspect the minified JS, search for strings like `/admin`, `/panel`, or any path, and discover the admin URL. Even "obscure" paths like `/tgs-panel-9x7k` are trivially findable via bundle inspection, browser dev tools, or automated OSINT crawlers.

### Solution: Multi-Layer Stealth Architecture

**Layer 1 — No Discoverable Route**
Remove all admin-related routes from React Router entirely. Instead, use a **secret keyboard sequence** (a custom "knock") on the public site. When the correct sequence is typed anywhere on the page, it unlocks the admin gate in `sessionStorage` and navigates to a generic, meaningless route.

**Layer 2 — Passphrase-Gated Pre-Auth**
The generic route renders a **blank page** with a single minimal input (styled to look like a 404 or empty page). The user must enter a **passphrase** that is validated against a **SHA-256 hash** stored in the code — the plaintext passphrase never appears in the bundle, making it unrecoverable via static analysis.

**Layer 3 — Code Splitting**
All admin components (`Admin`, `AdminLogin`, `ContentEditor`, etc.) are loaded via `React.lazy()` dynamic imports. They live in a separate JS chunk that is **only fetched after the passphrase gate is passed**, so even network traffic analysis of a normal visit reveals nothing.

**Layer 4 — Zero Fingerprinting**
- No route path contains "admin", "panel", "cms", "dashboard", or any recognizable keyword
- The knock sequence route uses a generic path like `/e` (single letter, looks like a typo/dead route)
- Page title stays unchanged (no "Admin" in `<title>`)
- No links to admin anywhere in the public site or sitemap
- Sign-up flow removed from login page entirely

### Implementation Steps

1. **Create `src/components/SecretKnock.tsx`** — A component that listens for a specific key sequence globally (e.g., typing `tgs2026` anywhere on the page). On match, sets `sessionStorage.setItem('_g', '1')` and navigates to `/e`.

2. **Create `src/pages/Gate.tsx`** — The passphrase pre-gate page:
   - Checks `sessionStorage._g` — if missing, renders `<NotFound />`
   - Shows a minimal, unstyled single input field (looks like nothing)
   - On submit, computes `SHA-256(input)` and compares to a hardcoded hash
   - On match, sets `sessionStorage._a = '1'` and lazy-loads the real login/admin flow
   - After 3 failed attempts, redirects to `/` and clears sessionStorage

3. **Update `src/App.tsx`**:
   - Remove `/admin` and `/admin/login` routes
   - Remove static imports of `Admin` and `AdminLogin`
   - Add route `/e` pointing to `Gate`
   - Add `<SecretKnock />` component inside `BrowserRouter`

4. **Update `src/pages/AdminLogin.tsx`**:
   - Remove sign-up toggle entirely
   - Change post-login navigate from `/admin` to `/e`
   - Remove "Admin" text from the heading (use something neutral)

5. **Update `src/components/ProtectedRoute.tsx`**:
   - Change redirect from `/admin/login` to `/e`

6. **Database migration** — Insert admin role for `enningbeth@gmail.com` into `user_roles` table. (Will need to create the account first or handle it via the gate.)

### What You'll Need to Remember
- **Knock sequence**: Type `tgs2026` on any page to unlock the gate
- **Passphrase**: You'll set this during implementation (I'll ask you)
- **URL**: After knock, go to `/e` and enter passphrase, then log in with email/password

### OSINT Attack Surface Analysis

| Attack Vector | Defense |
|---|---|
| Bundle string search for route paths | Route is `/e` — single letter, no semantic meaning |
| Bundle search for "admin"/"panel"/"cms" | All admin text removed from gate page; admin components code-split into separate chunk only loaded after passphrase |
| Automated crawling / sitemap | No links, no sitemap entry, route returns 404 without knock |
| Network traffic analysis | Admin chunk only fetched after passphrase — normal visits never load it |
| Browser history / autocomplete | Path `/e` is generic and meaningless |
| Google Dorking | No indexable content at `/e`, robots.txt already blocks it |
| Source code inspection (if repo is public) | Passphrase stored as SHA-256 hash only — not reversible from bundle |

