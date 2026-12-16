# ArganOilInBulk.com

Specialist argan oil site in English, French, Arabic and Spanish. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, next-intl for routing.

## Run it

Needs Node.js 22.18 or newer.

```
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run check` | Types, lint, tests and production build |
| `npm run start` | Serves the production build |
| `npm run check:links -- http://localhost:3000` | Crawls the running site: links, anchors, images, canonicals, hreflang, sitemap, 404s |

## Before going live

1. Read `docs/seo/DOORWAY-RISK-REMEDIATION.md` and decide about WholesaleArganOil.com.
2. Work through `docs/OWNER-VERIFICATION-REQUIRED.md`.
3. Copy `.env.example` to `.env.local` (or set the same names at your host). Forms report honestly that nothing was sent until the `SMTP_*` values are set.
4. Set `ALLOW_INDEXING=true` on production only, and rebuild. Every page is `noindex` until then.

## Where things are

| To change | Edit |
|---|---|
| Page text | `src/content/<en|fr|ar|es>/*.md` (one file per page; format explained in `src/lib/markdown.ts`) |
| Menus, buttons, form labels, alt text | `src/content/<locale>/ui.ts` |
| Phone, email, address, minimums | `src/data/business.ts` |
| Containers | `src/data/packaging.ts` |
| Products | `src/data/products.ts` |
| Reference ranges (`{{oleic}}` etc. in the text) | `src/data/reference.ts` |
| Photos | `public/images/`, registered in `src/data/images.ts` |
| Colours, type, layout | `src/app/globals.css` |

When you change a page, change it in all four languages and update its `updated:` date. `npm test` fails if a language is missing a section, table row or link.
