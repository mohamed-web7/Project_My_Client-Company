# FEIYU INDUSTRIE — Corporate Website

A production-ready, multilingual (EN / FR / AR) React + Vite website for **FEIYU INDUSTRIE**, an international rubber flooring manufacturer.

## Stack

- React 18 + Vite 5 (JavaScript, no TypeScript)
- react-router-dom v6 for routing
- Plain CSS (one global tokens file + per-component CSS, no Tailwind / UI library)
- Custom i18n via React Context (no `react-intl` / `i18next`)
- `prop-types` for runtime prop validation

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # outputs dist/
npm run preview      # serves the production build
npm run lint         # ESLint
npm run lint:css     # Stylelint
```

## Project layout

```
src/
├── main.jsx               # entry; sets <html lang dir> from localStorage BEFORE React mounts
├── App.jsx                # routes + scroll restoration + ErrorBoundary
├── styles/                # global tokens, resets, RTL utilities
├── i18n/                  # LanguageContext, hook, switcher, plural, translations
├── data/                  # site.js, categories.js, products.js, applications.js, nav.js
├── components/
│   ├── layout/            # Header, Footer, MobileBottomNav, PageShell, Container, Section
│   ├── mobile/            # MobileMenu (drawer with focus trap)
│   ├── ui/                # Button, Card, Badge, Icon, Image, Figure, Reveal, etc.
│   ├── product/           # ProductCard, ProductGallery, ProductSpecs, ProductVariants
│   ├── forms/             # QuoteForm
│   └── home/              # Hero, ManufacturingCredibility, ProductCategories, ...
└── pages/                 # HomePage, AboutPage, ProductsPage, ProductDetailPage, ...
```

The `assets/images/` directory is **read-only**. It is owned by the company; the website references it directly via relative paths from `public/` and component-level imports.

## How to update content

### Edit a translation

All user-visible strings live in `src/i18n/translations/{en,fr,ar}.js`. The files are nested objects keyed by dotted paths. To change a UI string:

1. Find the key in `en.js`.
2. Change the value in all three language files (or in `en.js` only — the other two will fall back to English until translated).
3. Save. Vite hot-reloads.

Namespaces used:
- `common.*` — shared buttons, labels, "Request a Quote", "Learn more", "Loading", "Coming soon"
- `nav.*` — top + bottom navigation
- `home.*`, `about.*`, `products.*`, `applications.*`, `service.*`, `quality.*`, `contact.*` — page copy
- `products.<slug>.*` — per-product name, short description, long description, alt text, features, spec values
- `specs.*` — global spec labels (Material, Thickness, Density, ...). One canonical label per language.
- `variants.*` — colorway / option names
- `status.*` — product availability labels
- `applications.*` — application / use-case names
- `forms.*` — form labels, placeholders, validation, success
- `footer.*`, `errors.*`, `legal.*`, `meta.*` — footer, error messages, legal pages, SEO meta

### Add a new product

1. Add a folder under `assets/images/Products/<your-slug>/` with at least a `main.{jpg,png}`.
2. Add an entry to `src/data/products.js` with the same slug and asset paths.
3. Add translations to all three `translations/*.js` files under `products.<slug>.*` (name, short description, long description, alt, features, spec values).
4. The product automatically appears on the Home, Products, and related-products areas.

### Add a new language

1. Create `src/i18n/translations/<code>.js` modeled on `en.js`.
2. Register the new language in `src/i18n/LanguageContext.jsx` (add to the `LANGUAGES` array with its `dir` and a label).
3. Add a button in `src/i18n/LanguageSwitcher.jsx` if not auto-generated.

### Update contact details

`src/data/site.js` is the single source of truth for email, phone, address, and social links. Replace the placeholders before launch.

### Update trust signals

`src/data/site.js` and the `home.*` translations are the only places where trust-signal copy lives. Per project policy, **no specific numbers, years, country counts, factory sizes, production capacities, customer names, or certification names are added without explicit user approval**. Banned phrases (ISO 9001, ISO 14001, CE, REACH, RoHS, EN 1177, "X years", "X countries", "X,000 m²") are flagged in code comments at the top of each credibility component.

## Multilingual & RTL

- English and French use LTR. Arabic uses RTL.
- `<html lang dir>` is set from `localStorage` **synchronously in `main.jsx` before React mounts**, then kept in sync by `LanguageContext`. This prevents a flash of wrong direction on Arabic reloads.
- All layout uses CSS logical properties (`margin-inline`, `padding-inline`, `text-align: start/end`, `inset-inline`, `border-start/end`). Do not introduce physical `left`/`right` in CSS or JSX styles.
- Arabic uses Latin digits (0–9) by user decision, for consistency in product specs and phone numbers.

## Accessibility

- Skip-to-content link is the first focusable element.
- Focus rings are visible on all interactive elements.
- `prefers-reduced-motion` is respected by the reveal and slide-in animations.
- All images have translated `alt` text sourced from per-product translation keys.
- The mobile menu traps focus and closes on Escape.
- The QuoteForm has labels, `aria-invalid`, and `aria-describedby` for errors.

## Production build

`npm run build` produces `dist/index.html` plus hashed JS and CSS assets. Drop the `dist/` directory on any static host (Vercel, Netlify, Cloudflare Pages, S3+CloudFront, or a traditional web host).

The site is a single-page app — ensure the host serves `index.html` for any unknown route (most hosts have a "SPA fallback" toggle; on Apache, add a `.htaccess` rewrite).
