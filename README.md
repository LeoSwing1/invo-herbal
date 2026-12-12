# Ivno Herbal Cosmetics — Phase 1

A mobile-first catalogue website built with Next.js App Router, React 19 and Tailwind CSS v4.
Phase 1 is catalogue and enquiry only: no cart, no checkout, no payment gateway.

Tagline: **Make every day better via nature.**

```bash
npm install     # Node.js 20.9+
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Structure

| Path | Purpose |
| --- | --- |
| `app/` | Home, catalogue, product detail, About, Contact, 404 and error routes |
| `app/api/enquiries/` | Server endpoint for the contact form |
| `components/` | Header, footer, product card, enquiry form, and the design system pieces below |
| `lib/products.ts` | Single source of truth for all 11 catalogue entries |
| `lib/site.ts` | Brand contact details and WhatsApp settings |
| `public/images/` | Product and hero imagery (placeholders until the shoot) |

## Design system — "The Sieve"

Everything Ivno sells is a *ground* botanical, so the visual language is taken from the product
itself: sieve meshes, concentric grind rings, mortar arcs and settling particles.

- **Type** — Fraunces (variable soft serif, optical sizing) for display; Instrument Sans for text.
- **Colour** — deepened botanical base (`--bark`, `--forest`, `--moss`, `--sage`) on warm paper,
  with an indigo accent (`--indigo: #36457a`) drawn from the Indigo Powder in the catalogue.
  All tokens live in `:root` at the top of the atelier section in `app/globals.css`.
- **Shapes** — `components/Sieve.tsx` renders three abstract variants (`rings`, `mesh`, `arc`)
  used as hero layers, card accents and page-hero marks.
- **Texture** — `components/GrainOverlay.tsx` is a single fixed SVG grain layer at 4% opacity.

### Motion

One easing (`--ease`), one duration scale, and one orchestrated page-load moment.

| Piece | Behaviour |
| --- | --- |
| `LoadingSplash` | Shows once per session. A blocking head script sets `html.splash-active` before paint, so repeat views never flash it. On exit it fires `ivno:ready`. |
| `Lines` | The page's single reveal gesture — each line rises out of its own mask. `onLoad` waits for `ivno:ready` instead of animating behind the splash. |
| `Motes` | Nine powder particles drifting up the hero. The only ambient motion on the page. |
| `Settle` | Seven particles falling into a rule, used as the section transition. |
| `ScrollProgress` | Indigo hairline, rAF-throttled. |
| `HeroLight` | Moves the hero's soft light toward the pointer. Pointer devices only. |
| `Reveal` | Retained for section and card staggering. |

Every one of these is disabled under `prefers-reduced-motion`. The splash also has a CSS-only
failsafe (`html.splash-active:not(.splash-js)`) so it clears itself if the bundle never hydrates.
No animation library is used; motion adds roughly 1 kB to the homepage bundle.

## Domain, SEO and sharing

Primary domain: **https://www.ivno.in**. It is read from `NEXT_PUBLIC_SITE_URL` with that value as the
fallback, so a domain change is one environment variable, not a code edit.

- `app/sitemap.ts` emits all 15 URLs (home, products, about, contact + 11 product pages) at `/sitemap.xml`.
- `app/robots.ts` allows everything except `/api/`, and points at the sitemap.
- `metadataBase`, per-page canonicals, and OG/Twitter cards are set on every route.
- `components/StructuredData.tsx` renders Organization schema site-wide, plus Product and
  BreadcrumbList schema on each product page. Product `offers` are deliberately omitted until real
  prices exist — fabricated prices in schema are a Merchant Center violation.
- `public/og.jpg` (1200x630) is the link-preview image. Regenerate it once real photography and the
  logo arrive.

Still to add when available: the Search Console verification token (there is a commented slot in
`app/layout.tsx`), GA4, and the Meta Pixel.

## Email / enquiry delivery

The contact form and the quote dialog both post to `/api/enquiries`, which sends over SMTP using
Professional Email powered by Titan (the GoDaddy mailbox on `ivno.in`). No third-party email service
is involved — one less account and one less set of DNS records.

Set these in Vercel -> Settings -> Environment Variables, then redeploy:

```
SMTP_HOST=smtp.titan.email
SMTP_PORT=465
SMTP_USER=care@ivno.in
SMTP_PASSWORD=<mailbox or application password>
ENQUIRY_TO_EMAIL=care@ivno.in
```

**Before this works:** open Titan webmail -> Settings -> Configure 3rd party apps and enable
third-party access. SMTP authentication fails without it. Port 465 uses implicit TLS; 587 with
STARTTLS also works if 465 is blocked.

Until the variables are set the endpoint returns an honest 503 and the form tells the visitor to use
WhatsApp or phone. It never pretends a message was delivered.

## Before launch

1. **Configure SMTP** as above, then submit a real test enquiry and confirm it lands in the inbox.
2. **Confirm product data** in `lib/products.ts`: real ingredients, approved descriptions, directions,
   warnings, pack sizes and prices. Prices are `null` and render as pending; they are never invented.
   Ubtan, 5-in-1, Herbal Hair Care and Herbal Face Pack carry internal notes where the formulation or
   the product-versus-range question still needs answering.
3. **Replace product photography** in `public/images/products/`, keeping the filenames. Each product
   uses three files: `<slug>.webp`, `<slug>-detail.webp` and `<slug>-tone.webp`. The current detail and
   tone images are derived from the main photo and should be replaced by real shots from the shoot.
4. **Add the logo** — the header, footer and splash use a text wordmark with the Ivno monogram.
5. **Add a privacy policy and terms page** — Meta requires a privacy policy URL for lead-gen campaigns.
6. **Add a rate limiter** on `/api/enquiries` before promoting the form widely.
7. **Fill the address fields** in `lib/site.ts` to upgrade Organization schema to LocalBusiness, and to
   match the Google Business Profile.
8. **Add the Search Console token, GA4 and the Meta Pixel** when available.
9. **Review all product, cosmetic-labelling, privacy, shipping and returns copy** with the business.

No therapeutic, hair-growth or medical claims are made anywhere in the content.

## Phase 2 readiness

Products are data-driven with stable slugs, categories, image paths and arrays of pack-size/price
records. Cart, checkout, payments, shipping and inventory can be added without replacing the
catalogue UI or the design system.
