# sbischoolcanopy.co.uk

Static Astro site for SBI's school canopy test site (London and the Home Counties).
Built for speed: plain HTML, one self-hosted font (Montserrat 400/700), WebP images
resized at build time, no frameworks or third-party scripts until analytics consent.

## Commands

```sh
npm install
npm run dev       # local dev server
npm run build     # builds to dist/
npm run check     # after a build: internal links, images, h1/title/description/canonical
```

## Where things live

| What | File |
|---|---|
| Phone, email, GA4 ID, nav, canopy types | `src/data/site.ts` |
| School projects (facts from SBI's portfolio, checked Dec 2026) | `src/data/projects.ts` |
| Customer review quotes (real words, trimmed only) | `src/data/reviews.ts` |
| Photos and alt text (from the optimised set and its manifest) | `src/assets/photos/`, `src/data/photos.json` |
| Planning permission guide (v2 draft, Dot reviewed) | `src/content/planning-guide.md`, `src/data/planning-faqs.json` |
| Schema (LocalBusiness, Service, FAQPage, BreadcrumbList) | `src/lib/schema.ts`, `src/layouts/Base.astro` |
| llms.txt, robots.txt, sitemap | `src/pages/llms.txt.ts`, `public/robots.txt`, `@astrojs/sitemap` |

## Analytics

GA4 only loads after the visitor accepts analytics cookies (Consent Mode v2, default
denied), and only once `ga4Id` in `src/data/site.ts` is a real ID (it is set to
G-330BB3TMH6; a G-XXXX placeholder switches analytics off). Two events fire on every tel: and mailto: click:

- `click_to_call`
- `click_to_email`

Both carry `link_location` (header, hero, contact-block, footer, page-hero, body) and
`page_path`. Mark both as key events in GA4.

## Hosting

`wrangler.jsonc` is set up for Cloudflare Workers static assets (`dist/`). Nothing is
deployed and no DNS has been changed. Going live needs Leo's yes: move the domain's DNS
to Cloudflare (copy the LCN mail-forwarding MX records first) and remove the two Kinsta
redirect rules.

## Content rules

- Quote reviews only in the customers' own words; label them as general SBI reviews; no Review schema.
- Area pages only where SBI has real school projects (London, Kent, Surrey border so far).
- No sail shades and no GRP door canopies.
- Yellow is an accent only (logo sun, stars, focus/underline).
