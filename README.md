# TheGurlStylez — Style Hub & CMS Platform

> **"Where That Girl Styles You"**
> A luxe, editorial scrollytelling website for TheGurlStylez — a UK-based personal & virtual fashion styling brand by Lizzy (@mslizzyx).

---

## 🎯 Overview

This is a full-stack web application that serves as both a **public-facing style hub** and a **CMS-managed content platform**. The site acts as a funnel to drive traffic to social platforms (Instagram, TikTok, Pinterest) while also capturing booking submissions from potential clients.

**Live Preview:** Built with Lovable, deployed frontend-ready for Netlify.

---

## 📸 Site Walkthrough

### 1. Hero Section

The landing view features a full-screen hero image with an animated gold gradient headline "TheGurl *Stylez*", the tagline "Where That Girl Styles You", and two prominent CTAs:
- **Book a Styling Session** → scrolls to the booking form
- **Follow on Instagram** → opens `https://www.instagram.com/thegurlstylez_/`

The navbar includes links to: **About**, **Services**, **Book**, **Connect**, plus an Instagram icon.

---

### 2. About Section (Homepage)

A two-column layout with:
- Left: Aspirational copy about the brand's mission — empowering women through fashion
- Right: Three numbered feature cards (Personal Styling, Virtual Styling, Event & Occasion) with hover effects
- CTA link to `@thegurlstylez_` Instagram

---

### 3. Services Section

Three service cards dynamically loaded from the database:

| Service | Price | Features |
|---------|-------|----------|
| Personal Styling | From £75 | In-person consultation, Wardrobe audit, Style profile creation, Outfit curation |
| Virtual Styling | From £45 | Video consultation, Digital mood boards, Shopping links, Ongoing support |
| Event Styling | From £120 | Occasion-specific looks, Accessory pairing, Hair & makeup direction, Full look coordination |

Each card has a **Book Now** CTA linking to the booking form. Background features a subtle image overlay.

---

### 4. Social Section — Follow the Journey

Central Instagram profile card showing:
- `@thegurlstylez_` with tagline and bio
- **Follow on Instagram** (gold gradient button)
- **Follow on TikTok** (outlined button) → `https://www.tiktok.com/@thegurlstylez_`

Below: **Embedded content gallery** pulling from the database — Instagram posts render as live iframes, Pinterest boards as showcase cards with platform icons.

---

### 5. Pinterest Boards Grid

A 3×2 grid of Pinterest board cards with emoji icons:

| Board | Pins |
|-------|------|
| 💅 NAILS4TGS | 16 Pins |
| 👟 Casual | 6 Pins |
| ✨ THEGURLSTYLEZ | 8 Pins |
| 🥂 OOTN | 4 Pins |
| 💌 Valentines | 6 Pins |
| 🏝️ Holiday | 2 Pins |

All link to `https://uk.pinterest.com/thegurlstylez_/` with a prominent **Explore All Boards on Pinterest →** CTA below.

---

### 6. Booking Form — Submit Your Request

A comprehensive styling request form with fields:
- **Full Name** (required)
- **Email** (required)
- **Instagram Handle** (optional)
- **Service** dropdown: Personal, Virtual, Event, Wardrobe Overhaul
- **Occasion / Event** (optional)
- **Tell Us About Your Style** textarea (required)

Submissions are validated client-side with Zod and saved directly to the database. Success shows a toast notification: *"Submission received! We'll be in touch soon ✨"*

---

### 7. Footer

Branded footer with:
- Gold gradient "TheGurlStylez" heading + tagline
- Three social icons: Instagram, Pinterest, TikTok (all correct URLs)
- Copyright © 2026
- Personal link: `@mslizzyx`

---

### 8. About Me Page (`/about`)

A dedicated About Me page featuring:
- **Hero**: "Meet *Lizzy*" with subtitle "Personal & Virtual Fashion Stylist · Based in Nottingham, UK"
- **Bio**: CMS-editable text about the stylist
- **Stats Bar**: 200+ Clients Styled | 205+ Instagram Followers | 6 Pinterest Boards | 3+ Years Experience
- **Journey Timeline**: 2022 (The Spark) → 2023 (TheGurlStylez Born) → 2024 (Going Digital) → 2025 (Scaling Up)
- **Philosophy Section**: CMS-editable styling philosophy
- **Story Section**: CMS-editable origin story
- **Featured Content**: Embedded social gallery
- **CTA**: Book a Session + Follow on Instagram

---

### 9. Admin Login (`/admin/login`)

Hidden admin authentication page (no link from public site). Features:
- Gold gradient "Admin" heading
- Email + Password fields
- Sign In button
- Toggle to Sign Up mode for account creation
- Protected by Lovable Cloud authentication

---

### 10. Admin CMS Dashboard (`/admin`)
*(Accessible only after authentication + admin role assignment)*

The admin panel features a sidebar-based layout with four management sections:

#### Content Editor
Edit all site text in real-time:
- Hero Title, Tagline, Quote
- About Bio, Journey, Philosophy
- Each field has an individual Save button
- Changes reflect immediately on the public site

#### Services Manager
- View all services with title, price, and features
- Delete services with one click
- Add new services: title, price, comma-separated features

#### Social Embeds Manager
- View all embeds with platform labels and featured stars
- Toggle featured status (⭐)
- Delete embeds
- Add new embeds: select platform (Instagram/TikTok/Pinterest), type (post/reel/board/pin/video), paste URL, optional title

#### Submissions Viewer
- View all styling requests in reverse chronological order
- Each submission shows: name, email, service, Instagram handle, occasion, style notes, submission date

---

## 🏗️ Architecture

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS + Custom Design System |
| Animations | Framer Motion |
| UI Components | shadcn/ui (Radix primitives) |
| State Management | TanStack React Query |
| Routing | React Router v6 |
| Backend | Lovable Cloud (Supabase) |
| Auth | Email/Password with role-based access |
| Validation | Zod |
| Fonts | Playfair Display, Cormorant Garamond, Montserrat |

### Design System

The site uses a dark luxe aesthetic with gold accents:

```css
--background: 0 0% 4%;       /* Deep black */
--primary: 42 76% 55%;        /* Gold */
--gold-light: 42 60% 70%;     /* Light gold */
--gold-dark: 42 80% 35%;      /* Dark gold */
--cream: 45 30% 92%;           /* Cream white */
```

Three font families:
- **Display**: Playfair Display (headings, hero text)
- **Accent**: Cormorant Garamond (taglines, quotes)
- **Body**: Montserrat (body text, labels, buttons)

### Database Schema

```
┌─────────────────────┐
│    site_content      │  Key-value CMS store
├─────────────────────┤
│ id (uuid, PK)       │
│ content_key (unique) │
│ content_value (text) │
│ content_type (text)  │
│ updated_at           │
└─────────────────────┘

┌─────────────────────┐
│     services         │  Styling service tiers
├─────────────────────┤
│ id (uuid, PK)       │
│ title (text)         │
│ price (text)         │
│ features (jsonb)     │
│ sort_order (int)     │
│ created_at / updated │
└─────────────────────┘

┌─────────────────────┐
│   social_embeds      │  Instagram/TikTok/Pinterest
├─────────────────────┤
│ id (uuid, PK)       │
│ platform (text)      │  instagram | tiktok | pinterest
│ embed_url (text)     │
│ embed_type (text)    │  post | reel | board | pin | video
│ title (text, null)   │
│ preview_image_url    │
│ sort_order (int)     │
│ featured (boolean)   │
│ created_at / updated │
└─────────────────────┘

┌─────────────────────┐
│  style_submissions   │  Booking form entries
├─────────────────────┤
│ id (uuid, PK)       │
│ name (text)          │
│ email (text)         │
│ instagram_handle     │
│ service (text)       │
│ occasion (text,null) │
│ style_notes (text)   │
│ created_at           │
└─────────────────────┘

┌─────────────────────┐
│    user_roles        │  Admin access control
├─────────────────────┤
│ id (uuid, PK)       │
│ user_id (uuid, FK)  │  → auth.users
│ role (app_role enum) │  admin | moderator | user
└─────────────────────┘
```

### Row-Level Security (RLS)

| Table | SELECT | INSERT | UPDATE | DELETE |
|-------|--------|--------|--------|--------|
| site_content | ✅ Public | 🔒 Admin | 🔒 Admin | 🔒 Admin |
| services | ✅ Public | 🔒 Admin | 🔒 Admin | 🔒 Admin |
| social_embeds | ✅ Public | 🔒 Admin | 🔒 Admin | 🔒 Admin |
| style_submissions | 🔒 Admin | ✅ Public | ❌ None | 🔒 Admin |
| user_roles | 🔒 Admin | ❌ None | ❌ None | ❌ None |

Admin checks use a `has_role()` security definer function to prevent RLS recursion.

---

## 📁 Project Structure

```
src/
├── assets/
│   ├── hero-image.jpg          # Hero background
│   └── services-image.jpg      # Services section bg
├── components/
│   ├── admin/
│   │   ├── ContentEditor.tsx    # CMS text editor
│   │   ├── EmbedsManager.tsx    # Social embeds CRUD
│   │   ├── ServicesManager.tsx  # Services CRUD
│   │   └── SubmissionsViewer.tsx# View booking requests
│   ├── AboutSection.tsx         # Homepage about block
│   ├── BookingForm.tsx          # Styling request form
│   ├── EmbedGallery.tsx         # Social embed renderer
│   ├── Footer.tsx               # Site footer
│   ├── HeroSection.tsx          # Hero with CTAs
│   ├── Navbar.tsx               # Fixed navigation
│   ├── ProtectedRoute.tsx       # Admin auth guard
│   ├── ServicesSection.tsx      # Service cards
│   ├── SocialSection.tsx        # Social hub section
│   └── ui/                      # shadcn components
├── hooks/
│   ├── useAuth.tsx              # Auth context + admin check
│   └── use-mobile.tsx           # Mobile detection
├── integrations/
│   └── supabase/
│       ├── client.ts            # Auto-generated client
│       └── types.ts             # Auto-generated types
├── pages/
│   ├── Index.tsx                # Homepage
│   ├── About.tsx                # About Me page
│   ├── Admin.tsx                # CMS dashboard
│   ├── AdminLogin.tsx           # Admin auth page
│   └── NotFound.tsx             # 404 page
├── App.tsx                      # Routes + providers
├── index.css                    # Design tokens + fonts
└── main.tsx                     # Entry point
```

---

## 🔗 Routes

| Path | Access | Description |
|------|--------|-------------|
| `/` | Public | Homepage — scrollytelling funnel |
| `/about` | Public | About Me page with bio, timeline, stats |
| `/admin/login` | Public | Admin authentication |
| `/admin` | Admin only | CMS dashboard |
| `*` | Public | 404 Not Found |

---

## 🚀 Social Links

| Platform | URL |
|----------|-----|
| Instagram | https://www.instagram.com/thegurlstylez_/ |
| TikTok | https://www.tiktok.com/@thegurlstylez_ |
| Pinterest | https://uk.pinterest.com/thegurlstylez_/ |
| Personal IG | https://www.instagram.com/mslizzyx/ |
| Email | TheGurlsStylez@gmail.com |

---

## 🔧 Setup & Deployment

### Prerequisites
- Node.js 18+
- Lovable Cloud (backend is auto-provisioned)

### Local Development
```bash
npm install
npm run dev
```

### Environment Variables
Auto-configured by Lovable Cloud:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID`

### Deploying to Netlify
1. Connect your GitHub repo to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Environment variables are embedded at build time

### Admin Setup
1. Navigate to `/admin/login`
2. Click "Need an account? Sign up" and create your account
3. Ask the developer to assign admin role in the database:
   ```sql
   INSERT INTO user_roles (user_id, role)
   VALUES ('<your-user-id>', 'admin');
   ```
4. Sign in at `/admin/login` — you'll be redirected to the CMS dashboard

---

## 📐 Social Embeds Strategy

The site supports two embed approaches:

### 1. Live iFrame Embeds
- **Instagram posts**: URL like `instagram.com/thegurlstylez_/p/CODE/` → rendered as `<iframe src="instagram.com/p/CODE/embed">`
- **TikTok videos**: URL like `tiktok.com/@user/video/ID` → rendered as `<iframe src="tiktok.com/embed/v2/ID">`
- Instagram's `embed.js` script is loaded dynamically for proper rendering

### 2. Static Showcase Cards
- For Pinterest boards or content that doesn't embed well
- Renders a styled card with platform icon, title, and "View on [platform]" link
- Links open in new tabs

Embeds are managed via the admin panel — paste a URL, select platform/type, toggle featured.

---

## 🎨 Design Philosophy

Inspired by **Melissa's Wardrobe (Melissa Holdbrook-Akposoe)** — the celebrity stylist behind "Mel Made Me Do It". The site aims for that same level of editorial sophistication:

- **Dark luxe aesthetic** with deep black backgrounds and gold accents
- **Scrollytelling narrative** — each section reveals with smooth Framer Motion animations
- **Fashion-editorial typography** — Playfair Display for headlines, Cormorant Garamond for elegant accents
- **Funnel-driven UX** — every section drives toward Instagram follows or booking submissions
- **Mobile-first responsive** — all sections adapt gracefully to mobile viewports

---

## 📄 License

Private project — © 2026 TheGurlStylez. All rights reserved.

Built with [Lovable](https://lovable.dev).
