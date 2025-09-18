# BUCHA Gallery & Restaurant — Premium Next.js Theme

A premium, responsive website for BUCHA Gallery & Restaurant built with Next.js 14 (App Router), Tailwind CSS, and modern UI patterns. The design uses a jade + gold palette for a refined Thai aesthetic with elegant micro‑interactions.

## Tech Stack
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS + Typography plugin
- next/font (Cormorant Garamond + Sarabun)
- Framer Motion for subtle animations
- Lucide React icons
- Built-in i18n (EN/TH), GA4 Analytics, Cookie consent

## Getting Started

Requirements:
- Node.js 18.17+ (or 20+)

Install dependencies:
```bash
npm install
```

Run the dev server:
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Environment variables (optional)
Copy `.env.local.example` to `.env.local` and fill in values:

```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXX
INSTAGRAM_USER_ID=1234567890
INSTAGRAM_ACCESS_TOKEN=YOUR_LONG_LIVED_TOKEN
```

If you skip these, the site still works. GA is disabled and the Instagram section shows placeholders.

## Project Structure
- `app/` — App Router pages and SEO routes
  - `page.tsx` — Home
  - `menu/`, `gallery/`, `about/`, `contact/` — Core pages
  - `layout.tsx` — Global layout, metadata, fonts
  - `sitemap.ts`, `robots.ts` — SEO routes
- `components/` — Reusable UI (Navbar, Footer, Hero, MenuCard, GalleryGrid, etc.)
- `lib/site.ts` — Business info, sample menu and gallery data
- `public/brand/` — Logo, favicon, Open Graph image
- `app/globals.css` — Global styles & utility classes

## Customization
- Colors are defined in `tailwind.config.ts` under `jade` and `gold` scales.
- Business information is in `lib/site.ts` (name, phone, address, socials, menu, gallery images).
- Brand assets live in `public/brand/`. Replace `logo.svg`, `favicon.svg`, and `og.svg` with your official files.
- Metadata and social previews are configured in `app/layout.tsx`.
- i18n strings live in `lib/dictionaries/en.ts` and `lib/dictionaries/th.ts`. The language switcher is in `components/LanguageSwitcher.tsx`.

## Production
To build and start a production server:
```bash
npm run build
npm start
```

## Deployment
You can deploy to Vercel easily:
- Create a new Vercel project and import this repository.
- Framework preset: Next.js
- Build command: `next build`
- Output: `.next`

## Notes
- All stock food/interior images are placeholders. Replace with your own photos when available.
- `Home` page includes JSON-LD Restaurant schema for richer SEO.

## License
This project is provided as a custom theme for BUCHA Gallery & Restaurant. All rights reserved.
