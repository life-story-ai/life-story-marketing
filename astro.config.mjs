// @ts-check
import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import { normalizeSiteHref } from './src/lib/site-links.js';
import { locales } from './src/lib/languages.ts';
import { withActiveOfferPromo } from './src/campaigns/index.ts';

const site = process.env.SITE_URL ?? 'https://life-story.ai/';
const base = new URL(site).pathname.replace(/\/$/, '');

function visitNodes(node, visitor) {
  if (!node || typeof node !== 'object') {
    return;
  }

  visitor(node);

  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      visitNodes(child, visitor);
    }
  }
}

function rehypeNormalizeLegacyLinks() {
  return (tree, file) => {
    const locale = file.data?.astro?.frontmatter?.locale === 'fr' ? 'fr' : 'en';

    visitNodes(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'a') {
        return;
      }

      const href = node.properties?.href;
      if (typeof href !== 'string') {
        return;
      }

      // Checkout links written in markdown carry the campaign promo code too.
      node.properties.href = withActiveOfferPromo(normalizeSiteHref(locale, href));
    });
  };
}

export default defineConfig({
  site,
  ...(base ? { base } : {}),
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
  // The host serves pages at URLs ending in "/"; links and canonicals use that form too.
  trailingSlash: 'always',
  // Keep the spaces that line breaks put between inline elements; Astro 7 drops them by default.
  compressHTML: true,
  vite: {
    build: {
      // Without a target, media queries use a syntax that iPhones before iOS 16.4 ignore.
      cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14'],
    },
  },
  markdown: {
    processor: unified({ rehypePlugins: [rehypeNormalizeLegacyLinks] }),
  },
  i18n: {
    defaultLocale: 'en',
    locales,
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
