import { getImage } from 'astro:assets';
import { getCollection, type CollectionEntry } from 'astro:content';
import { imageManifest } from '../content/images';
import type { Locale, LocalePaths } from '../content/types';
import { absoluteSiteUrl, pathsInEveryLanguage } from './i18n';
import { languages, localeRoot } from './languages';

export type BlogPostEntry = CollectionEntry<'blog'>;

export function getBlogIndexPath(locale: Locale) {
  return locale === 'en' ? '/blog' : `${localeRoot(locale)}/blog`;
}

export function getBlogPostPath({ data: { locale, routeSlug, path } }: BlogPostEntry) {
  return path ?? `${getBlogIndexPath(locale)}/${routeSlug}`;
}

export function sortBlogPosts(posts: BlogPostEntry[]) {
  return [...posts].sort((left, right) => right.data.publishDate.getTime() - left.data.publishDate.getTime());
}

export async function getBlogPostsByLocale(locale: Locale) {
  const posts = await getCollection('blog', ({ data }) => !data.draft && data.locale === locale);
  return sortBlogPosts(posts);
}

/** The addresses of an article in every language that has it, its own included. */
export function getArticlePaths(post: BlogPostEntry, posts: BlogPostEntry[]): LocalePaths {
  return Object.fromEntries(
    posts
      .filter((candidate) => candidate.data.translationKey === post.data.translationKey)
      .map((candidate) => [candidate.data.locale, getBlogPostPath(candidate)]),
  );
}

export const blogIndexPaths = pathsInEveryLanguage('/blog');

export function formatBlogDate(locale: Locale, publishDate: Date) {
  const formatted = new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : languages[locale].tag, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(publishDate);

  // French writes the first day of the month as an ordinal: « 1er décembre ».
  return locale === 'fr' ? formatted.replace(/^1 /, '1er ') : formatted;
}

export function getBlogPostModifiedDate(post: BlogPostEntry) {
  return post.data.updatedDate ?? post.data.publishDate;
}

/**
 * Up to `count` related posts in the same locale: the hand-picked `related` keys first,
 * then the most recent other posts, so every post always shows a full block.
 */
export function getRelatedBlogPosts(post: BlogPostEntry, posts: BlogPostEntry[], count = 3) {
  const candidates = sortBlogPosts(
    posts.filter((candidate) => candidate.id !== post.id && candidate.data.locale === post.data.locale && !candidate.data.draft),
  );
  const picked: BlogPostEntry[] = [];

  for (const key of post.data.related) {
    const match = candidates.find((candidate) => candidate.data.translationKey === key);
    if (match && !picked.includes(match)) {
      picked.push(match);
    }
  }

  for (const candidate of candidates) {
    if (picked.length >= count) {
      break;
    }
    if (!picked.includes(candidate)) {
      picked.push(candidate);
    }
  }

  return picked.slice(0, count);
}

/** Props of BlogPostPage. */
function getBlogPostProps(post: BlogPostEntry, allPosts: BlogPostEntry[]) {
  return { post, articlePaths: getArticlePaths(post, allPosts), relatedPosts: getRelatedBlogPosts(post, allPosts) };
}

/** Props of BlogPostPage for the article that keeps the address `path`. */
export async function getBlogPostPropsByPath(path: string) {
  const allPosts = await getCollection('blog', ({ data }) => !data.draft);
  const post = allPosts.find(({ data }) => data.path === path);
  if (!post) {
    throw new Error(`No article has the address ${path}.`);
  }
  return getBlogPostProps(post, allPosts);
}

/** Routes of the article pages under the blog of one language. */
export async function getBlogPostStaticPaths(locale: Locale) {
  const allPosts = await getCollection('blog', ({ data }) => !data.draft);

  return allPosts
    .filter((post) => post.data.locale === locale && !post.data.path)
    .map((post) => ({
      params: { slug: post.data.routeSlug },
      props: getBlogPostProps(post, allPosts),
    }));
}

/** Light JPEG of the cover for link previews: messaging apps often skip heavy images. */
export async function getBlogShareImage(post: BlogPostEntry) {
  const { cover } = post.data;
  const width = Math.min(cover.width, 1200);
  const height = Math.round((cover.height * width) / cover.width);
  // JPEG has no transparency, so transparent covers get the white of the page.
  const { src } = await getImage({ src: cover, width, height, format: 'jpg', background: '#ffffff' });

  return { src, width, height };
}

const organization = {
  '@type': 'Organization',
  name: 'Life Story AI',
  url: absoluteSiteUrl('/'),
};

export function getBlogPostingStructuredData(post: BlogPostEntry, canonicalPath: string, image: { src: string; width: number; height: number }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.data.title,
    description: post.data.description,
    image: {
      '@type': 'ImageObject',
      url: absoluteSiteUrl(image.src),
      width: image.width,
      height: image.height,
    },
    datePublished: post.data.publishDate.toISOString(),
    dateModified: getBlogPostModifiedDate(post).toISOString(),
    author: organization,
    publisher: {
      ...organization,
      logo: {
        '@type': 'ImageObject',
        url: absoluteSiteUrl(imageManifest.logoLarge.src),
        width: imageManifest.logoLarge.width,
        height: imageManifest.logoLarge.height,
      },
    },
    mainEntityOfPage: absoluteSiteUrl(canonicalPath),
    inLanguage: languages[post.data.locale].tag,
    isPartOf: {
      '@type': 'Blog',
      url: absoluteSiteUrl(getBlogIndexPath(post.data.locale)),
    },
  };
}
