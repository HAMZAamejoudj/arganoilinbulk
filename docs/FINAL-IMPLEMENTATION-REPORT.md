# Final implementation report

2026-12-16. Built in `arganoilinbulk`. Not deployed.

## Built

- 21 pages in English, French, Arabic (right to left) and Spanish: 84 URLs, plus a localised 404.
- Two product pages with gallery, container and quantity selector, reference table, checklist and FAQ. Grade comparison on / and /products.
- Order calculator: bottles, size, loss, weight range, containers. Results pass to the quote form.
- One request form for quotes, samples, documents, private label and questions. Checked in the browser and on the server, with a hidden spam field, timing check, same-origin check and rate limit. It never reports success unless the email was accepted.
- Site search, accessible menus, section navigation on long pages.

## Design

Colours from the logo: argan amber `#D99A1C`, olive `#4C5541`, deep green `#303A32`, drum-steel grey, off-white `#F8F7F2`. Manrope for Latin text, IBM Plex Sans Arabic for Arabic, both self-hosted. The recurring motif is the set of containers drawn to one true scale. Motion is limited to one image settle on the homepage, and it is off for visitors who prefer reduced motion.

## SEO

Unique titles and descriptions, canonicals, reciprocal hreflang with x-default, sitemap with dates from the content files, breadcrumbs, and Organization, WebSite, BreadcrumbList, Product and BlogPosting data. Product data carries **no price, offer, rating or availability**, so Google may say it isn't eligible for rich results. That is intended for quotation-only products. No ProductGroup, because containers aren't separate products. Structured data was checked for valid JSON and against visible content, not with Google's online tool.

## Tests actually run

In a Linux workspace with Chrome, against the production build.

| Test | Result |
|---|---|
| TypeScript, ESLint, production build | Pass, no errors |
| Unit and content tests | 15 of 15 pass |
| Link crawl | 84 pages, 756 anchor links, 17 images, 84 sitemap URLs, 5 invalid URLs return 404: no problems |
| Horizontal overflow | 84 pages at 1920, 1440, 1280, 1024, 768, 430, 390 and 360 px: none |
| Console and hydration errors | None |
| Calculator, transfer to quote, selectors, gallery, menus by keyboard, language switch, search | Pass |
| Content present with JavaScript off | Pass |
| Form without email settings | Says nothing was sent; offers filled-in email and WhatsApp |
| Form with a local test mail server | Delivered with correct recipient, reply address and quantity |
| Form abuse: missing fields, too fast, other origin, repeated | Refused (422, 400, 403, 429) |
| `npm audit` (production packages) | 0 vulnerabilities |

Lab speed on a throttled phone profile (1.6 Mbit/s, 150 ms, 4× slower processor, empty browser cache, local server with images already optimised): LCP 0.9 s on /, 1.0 s on the cosmetic page, 1.3 s on /ar; layout shift 0. Real visitors will differ. INP needs real-user data and wasn't measured.

Not tested: Safari, Firefox, real phones, screen readers, your hosting, your real mailbox.

Screenshots: `docs/screenshots/`.

## Main findings

1. **Overlap with WholesaleArganOil.com is high. Recommendation: consolidate to one domain** (`docs/seo/DOORWAY-RISK-REMEDIATION.md`).
2. The old landing page sent buyers to another site. Fixed.
3. Most old images were computer-generated. Replaced with photographs from your own sites.
4. No certificate details were found anywhere, so no certification is shown.

## Missing

Data sheets, COAs, certificates, original photo files, email settings, legal details, native review of three languages, Search Console data. Full list: `docs/OWNER-VERIFICATION-REQUIRED.md`.

## Not done

- Most pages are shorter than the brief's suggested word ranges. Table and reasons: `docs/content/CONTENT-QUALITY-AUDIT.md`.
- moroccanprivatelabel.com couldn't be inspected, and the two design reference sites weren't reviewed.
- Backlink profiles and search volumes: no tool available.
