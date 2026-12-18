# SEO

Search setup for adam-montgomery.ca. Audit date: 2026-12-18.

## Routes and status codes

| Path | Behaviour |
|---|---|
| `/` | Portfolio (index.html) |
| `/foundry` | Foundry page, same index.html via rewrite in `vercel.json` |
| `/foundry/` and any trailing slash | 308 to the no-slash path (`trailingSlash: false`) |
| `/projects`, `/experience`, `/interests` | 301 to `/` (routes of the 2025 multi-page site) |
| anything else | real 404 from `public/404.html` (`noindex`) |

Before this change a catch-all rewrite served the portfolio with 200 for every path, which
Search Console reported as "Duplicate without user-selected canonical" (Sep 20 2026).

## Head tags

- `index.html`: portfolio title, description, Open Graph, `Person` + `Organization` JSON-LD.
- `src/seo.ts`: per-route title, description, canonical and `og:*`, applied in `App.tsx` on route change.
  The canonical link exists only at runtime, because `/` and `/foundry` share one HTML file.
- Link-preview scrapers (LinkedIn, X) do not run JS, so `/foundry` previews show the portfolio's OG tags.

## Crawler files

- `public/robots.txt` points to `public/sitemap.xml` (`/`, `/foundry`).
- `public/llms.txt` site overview for AI crawlers.
- `public/og-image.jpg` share image (copy of `src/assets/portfolio/pfp.jpeg`).

## Search Console

Domain property `adam-montgomery.ca` covers subdomains too, including
`timber.adam-montgomery.ca` (301 to www.timber-app.ca) and `timber-preview.adam-montgomery.ca`.
The Nov 9 2026 "Not found (404)" alert is likely from those, not this site: check the URL list in
Indexing → Pages → Not found (404) before changing anything here.

## Open decisions (owner)

- Title and description wording in `index.html` and `src/seo.ts`.
- Old 2025 paths: 301 to `/` (current) or plain 404.
- Share image choice.
