# ROI Solar — Marketing Site

Single-page marketing site for **ROI Solar Inc.**, a family-owned solar + storage installer in Lodi, CA.

Built with React 19 + Vite + Tailwind CSS v4. Deployed as a static SPA on Vercel.

---

## Quick Start

```bash
npm install
npm run dev          # dev server on http://localhost:5173
npm run build        # production build to /dist
npm run preview      # preview built bundle
```

No external services or API keys are required to run locally.

---

## What's in the site

Sections render in this order (all on one page, smooth-scroll anchored):

1. **Navbar** — sticky, mobile drawer, click-to-call.
2. **Hero** — full-bleed photo, headline, dual CTAs, star row.
3. **Trust Strip** — 6 badges (horizontally scrollable on mobile).
4. **Why Switch** — 3 cards on rate hikes, NEM 3.0, backup power.
5. **How It Works** — 4-step timeline.
6. **Project Gallery** — 6 placeholder cards (photos pending).
7. **Founder Story** — dark navy section with stats.
8. **Reviews** — 3 testimonials + Google Reviews badge placeholder.
9. **Solar + Storage** — NEM 3.0 explainer + benefits.
10. **Consultation Form** — GoHighLevel embed point + trust panel.
11. **FAQ** — accordion (6 Qs).
12. **Footer** — contact, CSLB#, social placeholders.
13. **Mobile Sticky CTA Bar** — call + book buttons (fixed, mobile only).

---

## Things to swap in before going live

Every placeholder is clearly marked with `[PLACEHOLDER]` comments in the source.

### 1. Hero image
The site imports `src/assets/hero.jpg`. A **1×1 placeholder JPEG** ships there so the build works. Overwrite it with the real technician + Powerwall photo at the same path:

```
src/assets/hero.jpg
```

Recommended: 2400 × 1400 JPG, under ~400 KB. The hero overlays `rgba(0,0,0,0.55)` so the white headline stays legible.

### 1b. Brand logo
The Navbar and Footer import `src/assets/logo.png` and render it next to the wordmark. A **1×1 transparent placeholder PNG** ships there. Overwrite it with the real R.O.I. Solar Inc. logo (transparent background, ~400×400 PNG or SVG; the clean black line-art version is ideal for the light navbar). The footer auto-inverts the logo to appear white on the dark-navy background — if the result looks off, drop a light/white version at `src/assets/logo-light.png` and update the import in `Footer.jsx`.

### 2. GoHighLevel consultation form
Open `src/components/ConsultationForm.jsx` and replace the `GHL_EMBED_HTML` constant with the iframe/JS snippet copied from GoHighLevel for form ID `tQMZjf7ZyfNyU4maORxC`.

The snippet is rendered via `dangerouslySetInnerHTML`, so paste the raw HTML GHL provides — do not escape it.

### 3. Project gallery photos
In `src/components/ProjectGallery.jsx`, swap each `<PhotoPlaceholder>` block with an `<img src={...} alt="..." loading="lazy" />`. Labels, city pills, and savings lines can stay as-is or be edited inline.

### 4. Founder portrait
In `src/components/FounderStory.jsx`, replace the placeholder div (labelled `[PHOTO: Sean Matthews — founder portrait]`) with an `<img>` tag. Recommended: square or 4:5 portrait crop.

### 5. Google Reviews badge
In `src/components/Reviews.jsx`, swap the inline badge placeholder with the real Google Reviews widget or a linked badge image.

### 6. Social links
In `src/components/Footer.jsx`, update the three placeholder social `<a>` tags with real Facebook / Instagram / Google Business URLs.

---

## Deployment (Vercel)

This repo includes `vercel.json` for clean SPA routing (everything falls back to `index.html`).

1. Import the repo on Vercel.
2. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. Deploy. Vercel assigns a `*.vercel.app` subdomain automatically — no domain purchase needed for the demo.

---

## Design tokens

Defined in `src/index.css` via Tailwind v4 `@theme`:

| Token                  | Value     | Usage                        |
|------------------------|-----------|------------------------------|
| `--color-bg`           | `#F8F7F4` | Warm off-white page bg       |
| `--color-ink`          | `#1B2A3B` | Deep navy — primary text     |
| `--color-ink-dark`     | `#0F1E2D` | Hero overlay, dark sections  |
| `--color-cta`          | `#E8820C` | Warm orange — CTA buttons    |
| `--color-cta-hover`    | `#C96D08` | CTA hover                    |
| `--color-accent-green` | `#2E7D4F` | Savings/environmental proof  |
| `--color-border-soft`  | `#E2DDD6` | Card and divider borders     |

Typography: **Inter** from Google Fonts (400, 500, 600, 700, 800), with system-ui fallback.

---

## Animations

A tiny IntersectionObserver hook (`src/hooks/useScrollReveal.js`) reveals any element with class `reveal` when it enters the viewport. No external animation library. Respects `prefers-reduced-motion`.

---

## Accessibility notes

- Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`).
- `aria-labelledby` on each major section, `aria-expanded` on the mobile menu and FAQ buttons.
- Click-to-call phone number exposed in nav (mobile) and footer.
- Dark-overlay contrast on hero: body text uses `rgba(255,255,255,0.90)` or brighter.

---

## File tree

```
roi-solar/
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── assets/
    │   └── hero.png           # [PLACEHOLDER] swap with real hero.jpg
    ├── hooks/
    │   └── useScrollReveal.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── TrustStrip.jsx
        ├── WhySwitch.jsx
        ├── HowItWorks.jsx
        ├── ProjectGallery.jsx
        ├── FounderStory.jsx
        ├── Reviews.jsx
        ├── SolarStorage.jsx
        ├── ConsultationForm.jsx
        ├── FAQ.jsx
        ├── Footer.jsx
        └── MobileCTABar.jsx
```
