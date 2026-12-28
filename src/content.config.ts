import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { languages } from './lib/languages';
import type { Locale } from './content/types';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      locale: z.enum(Object.keys(languages) as [Locale, ...Locale[]]),
      translationKey: z.string(),
      routeSlug: z.string(),
      // Full address of an article that keeps one from outside the blog; it then needs its own file in src/pages.
      path: z.string().optional(),
      title: z.string(),
      description: z.string(),
      excerpt: z.string(),
      publishDate: z.coerce.date(),
      // Set when a post is materially revised; emitted as dateModified and sitemap lastmod.
      updatedDate: z.coerce.date().optional(),
      author: z.string(),
      cover: image(),
      coverAlt: z.string(),
      draft: z.boolean().optional().default(false),
      // Which call to action closes the post: the gift page for gift-themed posts, otherwise the product.
      cta: z.enum(['gift', 'product']).optional().default('product'),
      // translationKeys of hand-picked related posts (same locale); the list is topped up automatically to 3.
      related: z.array(z.string()).optional().default([]),
    }),
});

export const collections = { blog };
