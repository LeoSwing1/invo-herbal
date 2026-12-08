# Ivno Herbal Cosmetics — Phase 1

A mobile-first premium catalogue website built with Next.js App Router, React and Tailwind CSS v4. Phase 1 is a catalogue and enquiry experience; it intentionally has no cart, checkout or payment gateway.

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `app/` — homepage, product catalogue, dynamic product details, About and Contact routes
- `components/` — shared navigation, footer, product card, enquiry form and WhatsApp control
- `lib/products.ts` — single source of truth for the 11 catalogue entries, ingredients, descriptions, sizes and prices
- `lib/site.ts` — centralized brand contact and WhatsApp settings
- `public/images/` — temporary editable SVG product and hero placeholders

## Before launch

1. Add the official logo and replace the temporary text wordmark in `components/Header.tsx` and `components/Footer.tsx`.
2. Set `whatsappNumber` in `lib/site.ts` to the business number in international format, digits only (for example `919876543210`).
3. Replace placeholder email/phone and add the official Instagram URL.
4. Confirm every product's actual ingredients, approved descriptions, directions, warnings, pack sizes and price in `lib/products.ts`. Current null prices intentionally display as pending.
5. Replace the SVG placeholders in `public/images/` with professional product photography, retaining the filenames or updating the product data paths.
6. Connect `EnquiryForm.tsx` to a real backend, CRM or form provider. It currently validates the UI and shows a demo confirmation only; it does not transmit or store enquiries.
7. Update `metadataBase` in `app/layout.tsx` to the production domain and configure analytics, Search Console, sitemap and robots rules.
8. Review all product, cosmetic labelling, privacy, terms, shipping and returns content with the business before publishing.

## Product data notes

- All 11 requested catalogue entries are included.
- Multiple pack-size placeholders are present (100 g, 200 g, 500 g); replace them with each product's confirmed sizes.
- Prices are `null` until supplied and are never fabricated.
- Ubtan, 5-in-1 and range-level entries contain explicit internal notes where formulation/category clarification is required.
- No unverified therapeutic, hair-growth or medical claims are made.

## Phase 2 readiness

Products are data-driven and have stable slugs, categories, image paths, and arrays of pack-size/price records. This provides a clean base for adding cart, checkout, payments, shipping and inventory later without replacing the catalogue UI. Those commerce features are not enabled in Phase 1.

## Latest development updates

- Added live product search and category filters to the catalogue.
- Added an interactive pack-size selector on product detail pages; the selected size is included in the WhatsApp enquiry message when the business number is configured.
- Removed the example.com metadata base so the production domain can be added when the domain is confirmed.

## Current integration status

The catalogue and product interactions are frontend-ready. WhatsApp links remain inactive until the official number is entered in `lib/site.ts`. The contact form is still a demo UI and must be connected to an approved submission endpoint before launch. Product prices and pack sizes are placeholders and must be verified by Ivno.

## Latest implementation pass

- Added branded 404 and recoverable error pages.
- Removed the unverified example business email from customer-facing contact areas; it now displays a clear pending state until the official email is supplied.
- Kept logo replacement centralized in the shared header/footer so the final identity can be integrated without rebuilding page layouts.

## Build verification

`npm install` could not complete in the current build environment because the install process timed out. Run `npm install` in a Node.js 20.9+ environment with package registry access, then run `npm run build` and `npm run lint` before deployment.

## Enquiry backend setup

The contact form now posts to `/api/enquiries`. The server validates and sanitizes the submitted fields, checks a hidden honeypot field, and sends the enquiry through Resend. It does not store customer details in a database.

1. Copy `.env.example` to `.env.local`.
2. Create a Resend account and API key.
3. Verify the sending domain with Resend.
4. Set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, and `ENQUIRY_FROM_EMAIL` in the deployment environment.
5. Submit a real test enquiry after deployment and verify delivery and reply-to behaviour.

Until these environment variables are configured, the endpoint deliberately returns a clear service-not-configured response; it does not pretend to accept or store submissions. For a high-volume public launch, add an edge-compatible rate limiter (for example, Upstash Redis) and monitoring before promoting the form widely.

## Current implementation pass

- Refined the homepage with a premium editorial hero, category discovery cards, product collection section, ingredient story and conversion-focused contact section.
- Improved mobile layouts and added reduced-motion support.
- Added a real server-side enquiry endpoint using Resend, with field validation, HTML escaping and a honeypot field.
- Added category-aware catalogue links from the homepage.
- Removed internal editorial notes from public product detail pages.
- No logo, real product photography, prices, WhatsApp number or third-party credentials have been fabricated.

## Motion and editorial imagery pass

- Added lightweight IntersectionObserver-based reveal transitions for homepage sections, category cards, product cards and product detail content. No animation library was added, keeping the bundle lean.
- Added a continuously moving botanical marquee, staggered hero typography, slow hero-image movement, orbital accents, floating stamp, image zoom and refined hover states.
- Added reduced-motion handling so users who request reduced motion see static content without scroll-triggered delays.
- Added editorial botanical/skincare imagery from the Unsplash image CDN as temporary mood imagery. These are not Ivno product-packaging photographs and are labelled as botanical inspiration; replace them with licensed brand photography before launch.
- Product cards and detail pages retain clear copy that actual product packaging photography is still to follow.

## Visual asset note

The remote Unsplash image URLs are used as editorial placeholders. For production, download and optimize appropriately licensed assets into `public/images/` or replace them with Ivno's commissioned product photographs to avoid third-party hotlink dependency.


## Latest content updates
- Product catalogue and detail pages now use dedicated powder-and-botanical WebP images in `public/images/products/`.
- Homepage editorial image now uses the generated herbal powder collage.
- First-load splash now appears on each fresh page load, with the line “CONNECTING TO NATURE” and the supplied email/phone links.
- Contact details: care@ivno.in and 9837821276. WhatsApp remains separately configurable because a call number does not automatically confirm WhatsApp availability.

## Pre-launch and validation
The catalogue is hidden by default. Set `NEXT_PUBLIC_CATALOGUE_LIVE=true` and rebuild only after approving photography, pricing, pack sizes and product information. Configure `NEXT_PUBLIC_WHATSAPP_NUMBER` with the approved international number. Existing Resend settings remain required for enquiry delivery.

The GitHub Actions validation workflow runs dependency installation, lint, TypeScript and production build on pushes and pull requests. Require its passing status before merging/deploying. Local dependency installation was unavailable during this revision; full build and browser visual verification remain outstanding.
