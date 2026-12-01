import { execFileSync } from 'node:child_process';
import { staticPageKeys } from '../content/static-pages';
import { landingVariantPaths } from '../content/landing-paths';
import type { Locale } from '../content/types';

const rootStaticPageKeys = staticPageKeys.filter((page) => page !== 'mentions-legales');

interface SitePage {
  path: string;
  /** Files whose last commit dates the page content (for <lastmod>). */
  sources: string[];
}

const landingSources = (locale: Locale) => [`src/content/site.${locale}.ts`, 'src/content/product-facts.ts', 'src/campaigns/config.ts'];

function sitePages(): SitePage[] {
  const variants = Object.values(landingVariantPaths).flatMap((paths) =>
    (Object.entries(paths) as Array<[Locale, string]>).map(([locale, path]) => ({
      path,
      sources: [...landingSources(locale), 'src/content/landing-variants.ts'],
    })),
  );

  return [
    { path: '/', sources: landingSources('en') },
    { path: '/fr', sources: landingSources('fr') },
    ...variants,
    { path: '/impact', sources: ['src/content/impact.ts'] },
    { path: '/fr/impact', sources: ['src/content/impact.ts'] },
    { path: '/blog', sources: ['src/content/blog/en'] },
    { path: '/fr/blog', sources: ['src/content/blog/fr'] },
    { path: '/press-kit', sources: ['src/pages/press-kit.astro'] },
    ...rootStaticPageKeys.map((page) => ({ path: `/${page}`, sources: ['src/content/static-pages.ts'] })),
    ...staticPageKeys.map((page) => ({ path: `/fr/${page}`, sources: ['src/content/static-pages.ts'] })),
  ];
}

/**
 * Date of the last commit touching any of `sources`, or undefined when git
 * history is unavailable (the deploy workflow checks out full history).
 */
function lastCommitDate(sources: string[]) {
  try {
    const output = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...sources], { encoding: 'utf8' }).trim();
    return output || undefined;
  } catch {
    return undefined;
  }
}

/** Indexable non-blog pages, each with the date its content last changed. */
export function getCanonicalSitePages() {
  return sitePages().map(({ path, sources }) => ({ path, lastmod: lastCommitDate(sources) }));
}

export function getCanonicalSitePaths() {
  return sitePages().map(({ path }) => path);
}
