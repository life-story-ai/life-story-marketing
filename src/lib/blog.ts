import { getImage } from 'astro:assets';
import { getCollection, type CollectionEntry } from 'astro:content';
import { imageManifest } from '../content/images';
import type { BlogLocale } from '../content/types';
import { absoluteSiteUrl } from './i18n';

export type BlogPostEntry = CollectionEntry<'blog'>;

export function getBlogIndexPath(locale: BlogLocale) {
  return locale === 'fr' ? '/fr/blog' : '/blog';
}

export function getBlogPostPath(locale: BlogLocale, slug: string) {
  return `${getBlogIndexPath(locale)}/${slug}`;
}

export function sortBlogPosts(posts: BlogPostEntry[]) {
  return [...posts].sort((left, right) => right.data.publishDate.getTime() - left.data.publishDate.getTime());
}

export async function getBlogPostsByLocale(locale: BlogLocale) {
  const posts = await getCollection('blog', ({ data }) => !data.draft && data.locale === locale);
  return sortBlogPosts(posts);
}

export function findTranslatedBlogPost(post: BlogPostEntry, posts: BlogPostEntry[]) {
  return (
    posts.find(
      (candidate) => candidate.id !== post.id && candidate.data.translationKey === post.data.translationKey && candidate.data.locale !== post.data.locale,
    ) ?? null
  );
}

export function formatBlogDate(locale: BlogLocale, publishDate: Date) {
  const formatted = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-US', {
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

/** Routes of the article pages of one language, with the props of BlogPostPage. */
export async function getBlogPostStaticPaths(locale: BlogLocale) {
  const allPosts = await getCollection('blog', ({ data }) => !data.draft);

  return allPosts
    .filter((post) => post.data.locale === locale)
    .map((post) => ({
      params: { slug: post.data.routeSlug },
      props: {
        post,
        translatedPost: findTranslatedBlogPost(post, allPosts),
        relatedPosts: getRelatedBlogPosts(post, allPosts),
      },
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
    inLanguage: post.data.locale,
    isPartOf: {
      '@type': 'Blog',
      url: absoluteSiteUrl(getBlogIndexPath(post.data.locale)),
    },
  };
}
