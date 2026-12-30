# VITARICHAI — Enterprise AI Technology Website

A complete, production-ready static corporate website for VITARICHAI, built with **Astro 7**, **TypeScript**, and **Tailwind CSS 4**.

## Quick Start

Requirements: Node.js >= 22.23.4, npm >= 9.6.5

```bash
npm install
npm run dev        # local development at http://127.0.0.1:4321
npm run check      # Astro / TypeScript diagnostics
npm run build      # production build -> dist/
npm run preview    # preview the built site at http://127.0.0.1:4321
```

## Deployment

`dist/` contains the complete static site and can be deployed to any static host or CDN (Cloudflare Pages, Netlify, Vercel, GitHub Pages, S3 + CloudFront, Nginx).

- Build command: `npm run build`
- Output directory: `dist`
- Set the canonical site URL in `astro.config.mjs` (`site`) before deploying to a different domain.
- `public/robots.txt` and the generated `sitemap-index.xml` reference `https://vitarichai.com`.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/solutions` | AI Solutions |
| `/solutions/ai-automation` | AI Workflow Automation |
| `/solutions/generative-ai` | Generative AI Applications |
| `/solutions/ai-agents` | AI Agent Solutions |
| `/solutions/data-intelligence` | Data Intelligence |
| `/solutions/enterprise-integration` | Enterprise AI Integration |
| `/services` | Technology Services |
| `/industries` | Industries |
| `/cases` | Case Studies — six illustrative scenarios |
| `/cases/invoice-intake-shared-services` | Scenario 01 — Business & Administrative Services |
| `/cases/policy-desk-professional-services` | Scenario 02 — Financial & Professional Services |
| `/cases/service-desk-agent-approval` | Scenario 03 — Technology & SaaS |
| `/cases/plant-operations-reporting` | Scenario 04 — Manufacturing & Supply Chain |
| `/cases/saas-support-copilot` | Scenario 05 — Retail & E-commerce |
| `/cases/referral-intake-clinic-network` | Scenario 06 — Healthcare & Life Sciences |
| `/insights` | Insights |
| `/insights/[slug]` | 6 full-length articles |
| `/contact` | Contact Us |
| `/privacy` | Privacy Policy (draft) |
| `/terms` | Terms of Use (draft) |

## Illustrative Case Scenarios

All six case studies under `/cases` are **composite illustrative scenarios**, not client engagements. The site states this in four places so it cannot be missed:

- a global `.example-tag` ("Illustrative scenario · not client data") in the case hero, homepage scenario section, and solution pages;
- a `NOT CLIENT DATA` badge inside every `CaseFigure` illustration;
- `CASE_DISCLAIMER` in `src/data/cases.ts`, printed under each scenario and in list views;
- per-figure notes clarifying that every number is a planning assumption, not a measured result.

Scenario content (context, operating context, challenge, approach, guardrails, highlights, outcome, open questions) lives in `src/data/cases.ts`. Solution pages and industry pages link to their scenario through `scenarioSlug` / `caseSlug`, so editing a scenario in one place updates every reference. Do not add real-looking client names, logos, quotes, or audited percentages to this data.

## Project Structure

```
src/
  components/          Header, Footer, Button, Container, SectionHeading, PageHero, Figure,
                       ArticleCard, ServiceCard, IndustryCard, CTASection, FAQAccordion, ContactForm
    illustrations/     Original SVG artwork (no external image assets):
                       HeroVisual, SolutionPlate, SolutionPattern, ServiceFigure, IndustryVisual,
                       CaseFigure, ArticleArt, EditorialFigure
  content/insights/    6 Markdown articles (frontmatter schema in src/content.config.ts)
  data/                navigation.ts, solutions.ts, services.ts, industries.ts, cases.ts
  layouts/             BaseLayout.astro, ArticleLayout.astro
  pages/               All routes (solution, case and article detail pages via getStaticPaths)
  styles/global.css    Design tokens (Tailwind v4 @theme) and shared primitives
public/                favicon.svg, robots.txt, og-default.svg
scripts/               preview.mjs, sections.mjs, smoke.mjs, interactions.mjs (QA utilities)
```

## Design System

Tokens are defined in `src/styles/global.css` via Tailwind v4 `@theme`:

- Navy `#101B3D` · Blue `#3568F5` · Violet `#7958E8` · White `#FFFFFF`
- Surface `#F5F7FC` · Ink `#30384B` · Muted `#6B7280` · Border `#E5E9F2`
- Display: Manrope · Body: Inter · Editorial pull-quotes: Source Serif 4
- Content max-width: 1280px · Responsive breakpoints: 1100 / 1024 / 968 / 900 / 768 / 640px
- Navigation collapses to the mobile menu at **1100px** (7 top-level items plus the CTA do not fit below that width).
- Editorial helpers in `global.css`: `.example-tag` (dashed pill for illustrative content), `.pull-quote` (serif italic), `.text-link`.
- `prefers-reduced-motion` is respected across all animations.

### Figures, captions and numbering

Every major block pairs an argument with a thematic SVG via `src/components/Figure.astro`, which renders the frame plus a caption row (`.fig-label` figure number + sentence `.fig-text`). Captions are passed from data (`figureCaption` in solutions/services/industries, `figureCaption` in cases) so copy and artwork stay together. Figure numbers are local to each page: homepage uses Fig. 01–11, the five solution pages use Fig. 01–02, services use Fig. 01–06, the case pages label their artwork by scenario number, and the about page uses Fig. 01–04.

All artwork is original inline SVG built from the same token palette. `.minor` class on secondary SVG text hides the smallest labels on narrow screens (see `Figure.astro`).

## Contact Form Configuration (Pending)

The contact form implements client-side validation, accessible labels, honeypot spam protection, and a loading state. **No API keys or credentials are embedded in client-side code.**

Currently no endpoint is configured. Submitting a valid form shows an honest "Integration pending" status and does **not** claim that an inquiry was sent.

To enable delivery:

1. Choose a server-side form provider or your own API endpoint (e.g. Formspree, Basin, a serverless function, or a CRM webhook) that stores secrets server-side.
2. Set the endpoint in one of two ways:
   - Edit `src/components/ContactForm.astro` and set `data-endpoint="https://your-provider/..."` on `<form id="contact-form">`; or
   - Provide runtime configuration before the form script executes:
     ```html
     <script is:inline>window.VITARICHAI_FORM_CONFIG = { endpoint: "https://your-provider/..." };</script>
     ```
     If your endpoint requires a bearer token, inject it server-side into a same-origin proxy — **never** expose a secret token in client-side JavaScript.
3. The form sends `POST` with `Content-Type: application/json` and fields: `fullName`, `businessEmail`, `companyName`, `industry`, `areaOfInterest`, `message`, `consent`.
4. Success state is shown only when the endpoint responds with HTTP 2xx.
5. Update `src/pages/contact.astro` and `src/pages/privacy.astro` to replace the pending-integration notice and list the actual service provider.

## Items Requiring Verification Before Production

- **Email address**: `hello@vitarichai.com` is a suggested address and must be verified before being presented as an active business contact.
- **Telephone**: `+1 (302) 555-0148` is a fictional demonstration number and is clearly labeled as such; replace with a verified number or remove it.
- **Legal documents**: `/privacy` and `/terms` are draft website documents, not legal advice. Review with qualified counsel and add the actual effective date and service providers.
- **Contact form endpoint**: see above.
- **Business claims**: the site intentionally avoids fabricated history, customer references, awards, certifications, performance figures, and proprietary model claims. Case studies are labelled illustrative scenarios; keep both disciplines when adding new content.

## QA Scripts

```bash
node scripts/smoke.mjs                 # verifies 27 built routes, internal links, metadata, no placeholders
node scripts/preview.mjs               # renders routes at 5 viewports, checks overflow/console/images
node scripts/interactions.mjs          # 15 interaction checks: nav dropdown, mobile menu, FAQ, back-to-top, insights filter/search/load-more, contact validation
ROUTES=/,/about node scripts/preview.mjs
ROUTES=/cases/invoice-intake-shared-services ONLY_VIEWPORT=mobile-390 SKIP_SHOT=true node scripts/preview.mjs
```

`preview.mjs` environment variables: `ROUTES` (comma-separated), `ONLY_VIEWPORT` (`desktop-1440`, `tablet-1024`, `tablet-768`, `mobile-390`, `mobile-375`), `FULL_PAGE`, `SKIP_SHOT`, `SHOT_DIR`, `PREVIEW_URL`. On Windows Git Bash prefix with `MSYS_NO_PATHCONV=1` so route arguments are not converted to filesystem paths.

## Deployment

| Item | Value |
| --- | --- |
| GitHub repository | `squalldai/vitarichai`, production branch `main` |
| Hosting | Cloudflare Pages project `vitarichai`, Git integration (GitHub App) |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | `NODE_VERSION=22` (Pages environment variable) |
| Default URL | `https://vitarichai.pages.dev` |
| Custom domains | `https://vitarichai.com`, `https://www.vitarichai.com` (CNAME → `vitarichai.pages.dev`, proxied) |

Workflow: change files, commit and push to `main` on GitHub. Cloudflare Pages picks up the push automatically, runs `npm run build`, and publishes `dist` to production. No manual upload step is needed; pull requests get preview deployments.

DNS note: the zone `vitarichai.com` is on Cloudflare nameservers (`anna`/`julian.ns.cloudflare.com`). Web traffic uses two proxied CNAME records; mail records (Zoho MX, SPF, DKIM, DMARC, MTA-STS) are left untouched.

Build notes:

- `astro.config.mjs` includes a small `astro:build:done` integration that rewrites internal links, `canonical` and `og:url` to trailing-slash URLs, because Cloudflare Pages answers `/path` with a 308 redirect to `/path/`. Internal navigation and canonicals therefore point straight at the final URL.
- `src/pages/404.astro` builds to `dist/404.html`; Cloudflare Pages serves it with an HTTP 404 status and `noindex`.
- A zone redirect rule sends `www.vitarichai.com/*` to `https://vitarichai.com/*` with a 301, preserving path and query string.
