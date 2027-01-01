<h1 align="center">Life Story AI Marketing</h1>

<div align="center">
  Marketing landing page for <strong>Life Story AI</strong>, built with Astro in English, French, Spanish, German, Italian, Portuguese and Simplified Chinese.
</div>

<div align="center">

`Astro 7` `Node 22+` `Static Site` `EN / FR`

</div>

<p align="center">
  <img src="./src/assets/landing/og-cover.jpg" alt="Life Story AI landing page preview" width="860" />
</p>

<div align="center">
  <a href="https://life-story.ai">life-story.ai</a>
  |
  <a href="https://life-story.ai/fr">Version francaise</a>
</div>

## Overview

This repository contains the public-facing marketing site for Life Story AI: a bilingual landing page for an AI-assisted memoir and family story product. The site is content-driven, image-rich, and optimized for static delivery.

The codebase keeps the page structure reusable while storing most marketing copy in typed locale files, which makes it straightforward to update messaging without reshaping the UI every time.

## What Is In Here

- Seven languages with Astro i18n routing (older blog articles: English and French only)
- Reusable landing-page sections for hero, testimonials, pricing, FAQ, and galleries
- Typed content model for localized marketing copy
- Static build output served by GitHub Pages
- Canonical, alternate-language, and social meta tags
- Built-in GTM and PostHog snippets in the base layout
- GitHub Actions workflow that builds and publishes the site

## Tech Stack

| Layer | Choice |
| :-- | :-- |
| Framework | Astro 7 |
| Language | TypeScript-style Astro modules |
| Styling | Project CSS in `src/styles/` |
| Hosting | GitHub Pages (static export) |
| CI/CD | GitHub Actions |

## Quick Start

### Local development

Images are stored with Git LFS: without `git lfs pull` the build fails.

```bash
git lfs pull
npm install
npm run dev
```

The dev server starts on `http://localhost:4321`.

### Production build

```bash
npm run build
npm run preview
```

## Content Workflow

Most day-to-day edits happen in the localized content files:

- `src/content/site.en.ts` for English copy
- `src/content/site.fr.ts` for French copy
- `src/content/site.<locale>.ts`, `landing-variants.<locale>.ts` and `pages.<locale>.ts` for the home page, the landing pages and the other pages in Spanish (`es`), German (`de`), Italian (`it`), Portuguese as in Brazil (`pt`) and Chinese (`zh`)
- `src/content/types.ts` for the shared content schema

The routes are intentionally thin:

- `src/pages/index.astro` renders the English page
- `src/pages/fr/index.astro` renders the French page
- `src/pages/[locale]/` renders every page of the other languages

A changed text must be changed in every language. A new page gets its translations in `pages.<locale>.ts` and its path in `languagePaths`, which feeds the language menus and the `hreflang` links.

The English home page sends visitors on to the home page in the language of their browser, or in the one last chosen in a language menu (`HomeLanguageRedirect.astro`). No other page does.

To add a language: its code in `Locale` (`src/content/types.ts`), its line in `src/lib/languages.ts`, its three content files, its lines in `product-facts.ts` and `landing-paths.ts`; the type check (`npx tsc --noEmit -p .`) names the other places. The name of the plans and the currency are those of the app (`docs/languages.md` in the app's repository).

Shared page assembly lives in `src/components/LandingPage.astro`, and SEO, analytics, fonts, and global scripts are handled in `src/layouts/BaseLayout.astro`.

## Promotions

`src/campaigns/` runs seasonal promotions: banner, colors, changes on the landing pages and discount code.

- `definitions/<name>.ts`: one file per promotion, with its dates, code, theme and texts
- `offer-copy.ts`: wording of a discount in every language, shared by all promotions
- `config.ts`: the list of promotions and the master switch
- `src/styles/campaigns/<theme>.css` and `src/assets/campaigns/<theme>/`: drawings and rules of a theme

To add one:

1. Create the code in Stripe, without usage or product limits (the app refuses those), ending at the same instant as the promotion.
2. Copy a definition, change its id, dates, code and texts, and add it to the list in `config.ts`. A language without texts shows no promotion.
3. For a new theme, add its stylesheet and import it in `src/styles/site.css`.
4. Look at it on any date: `CAMPAIGN_NOW=2027-01-20T12:00:00Z npm run build -- --force`.

The dates shown are derived from `deadlines`. With several, the site announces the first, then says that the offer is extended to the next one. The daily build makes the change, usually shortly after 08:00 UTC. In Italian, "fino al" before the date has to be changed for a deadline on the 1st, 8th or 11th.

## Project Shape

```text
.
|-- src/
|   |-- assets/landing/      # landing visuals, covers, screenshots, video
|   |-- campaigns/           # seasonal promotions
|   |-- components/          # reusable section components
|   |-- content/             # typed marketing content, one file per language
|   |-- layouts/             # page shell, meta tags, analytics
|   |-- lib/                 # locale helpers
|   |-- pages/               # /, /fr and /[locale] routes
|   `-- styles/              # site styles
|-- public/                  # public static assets
`-- .github/workflows/       # build and publish to GitHub Pages
```

## Deployment Notes

- `astro.config.mjs` is configured for `https://life-story.ai`
- Output mode is `static`
- Default locale is English at `/`
- French lives at `/fr`, the other languages at `/es`, `/de`, `/it`, `/pt` and `/zh`
- Pushing to `master` publishes the site at once (`.github/workflows/deploy_pages.yml`)
- The same workflow rebuilds the site every day, so seasonal campaigns start and end on time
- `public/CNAME` holds the domain name

## Scripts

| Command | Purpose |
| :-- | :-- |
| `npm run dev` | Start the Astro dev server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run astro -- --help` | Show Astro CLI help |

## Node Version

This project expects:

```text
Node >= 22.23.4
```

## Why This README Exists

Because a landing page repo should not look like it was left on the default starter template.
