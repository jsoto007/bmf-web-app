# Burdier Mobile Phlebotomy — website

Single-page marketing site for [burdiermobilephlebotomy.com](https://burdiermobilephlebotomy.com), built with Next.js 16 (App Router), React 19 and CSS Modules. It leads with at-home blood draws for patients and families, with a separate path to request a mobile collection proposal for an organization.

## Run it

```bash
npm install
npm run dev
```

Requires Node 20.9 or newer (`.nvmrc` and Netlify pin 22). Open <http://localhost:3000>. `npm run build && npm start` serves the production build; `npm run lint` runs ESLint. `scripts/smoke.sh` (after a build) starts the production server and checks every public route and the form endpoint's validation paths — the same script CI runs.

## CI and deployment

- **CI:** `.github/workflows/ci.yml` runs lint, build and the smoke test on every pull request and on pushes to `main`.
- **Netlify:** `netlify.toml` builds with Node 22 through Netlify's Next.js Runtime, so route handlers (`/api/contact`, `/llms.txt`, …) run as functions and static pages are served from the CDN. Connect the repo in Netlify, keep the defaults the file provides, and add the contact-form environment variables (below) in *Site configuration → Environment variables*. Security headers come from `next.config.js`. Keep the repo root free of other ecosystems' manifests (`Pipfile`, `requirements.txt`, `Gemfile`…): Netlify's build image installs toolchains for any it finds, and a stray `Pipfile` once failed every build by demanding Python 3.8.

## Contact form delivery

The home-visit and partner proposal forms both post to `src/app/api/contact/route.js`, which validates the submission server-side and delivers it through one of two channels. Copy `.env.example` to `.env.local` and set **one**:

| Channel | Variables |
| --- | --- |
| Webhook (Zapier, Make, a CRM…) | `CONTACT_WEBHOOK_URL` — receives the submission as JSON |
| Email via [Resend](https://resend.com) | `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (comma-separate for several), `CONTACT_FROM_EMAIL` |

With neither set, development logs each submission to the terminal and reports success; production returns an error and the form shows the phone number as a fallback, so an unconfigured deploy never silently drops a lead.

Validation rules live in `src/lib/contact.js` and are shared by the form and the API route. A hidden honeypot field drops most bot submissions.

## SEO and AI readability

- `src/lib/site.js` holds the canonical URL, title, description and service areas; `src/app/layout.js` turns them into metadata (Open Graph, Twitter card, robots directives, canonical). Netlify deploy and branch previews emit `noindex` metadata.
- `src/app/robots.js`, `sitemap.js` and `manifest.js` generate `/robots.txt`, `/sitemap.xml` and `/manifest.webmanifest`. Robots explicitly allows the major AI crawlers and blocks only `/api/`.
- `src/lib/seo.js` builds a Schema.org graph (Organization, WebSite, WebPage and a service catalog that includes at-home blood draws) from `content.js`, rendered as JSON-LD on the page.
- `/llms.txt` and `/llms-full.txt` (route handlers in `src/app/`) publish the site’s service information as plain Markdown for AI assistants, generated from the same `content.js`, so they never drift from the page.
- `public/og-image.png` is the 1200×630 social preview. Regenerate it if the headline changes.
- After claiming the domain in Google Search Console, set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to emit the verification tag.
- `netlify.toml` 301-redirects `www.` and the production Netlify host to the apex domain so there is one canonical URL. The sitemap carries image entries, and the Schema.org `WebPage` has `datePublished` / `dateModified` — bump `PAGE_MODIFIED` in `src/lib/site.js` when page content changes.
- `src/app/not-found.js` returns a real 404 (noindex) with links back, so dead links never become soft-404s. Fonts use size-adjusted fallbacks to avoid layout shift, and `next/image` serves AVIF/WebP.

## Where things live

```
src/app/
  layout.js          self-hosted Cormorant Garamond and metadata
  fonts/             the two variable .woff2 files
  page.js            section order + JSON-LD
  robots.js, sitemap.js, manifest.js
  llms.txt/, llms-full.txt/   plain-text routes for AI assistants
  globals.css        responsive styles and reduced-motion rules
  content.js         all page copy
  components/        request dialog, navigation, tabs and scroll motion
  api/contact/       form endpoint
src/lib/contact.js   form schema + validation shared by client and server
src/lib/site.js      canonical URL, SEO title/description and service areas
src/lib/seo.js       JSON-LD graph and llms.txt generators
public/              hero photo, logo, social image
```

The home page uses fluid type, responsive grids and scroll-triggered motion. It honors the visitor’s reduced-motion setting. The two home-visit photographs are illustrative.

## Content to confirm with the client

Several claims were written for the redesign and are not on the previous site:

- The four service lines, and the program and coordinator details.
- The chain-of-custody and privacy statements.
