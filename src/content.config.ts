import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    titleOriginal: z.string().optional(),
    author: z.string(),
    authorBio: z.string(),
    country: z.enum(['china', 'usa', 'russia', 'europe', 'south-america', 'north-america', 'southeast-asia']),
    category: z.enum(['finance', 'history', 'culture', 'social-science', 'psychology']),
    ratingScore: z.number(),
    ratingSource: z.string(),
    ratingCount: z.string().optional(),
    reviewUrl: z.string(),
    reviewSite: z.string(),
    cover: z.string().optional(),
    publishYear: z.number().optional(),
  }),
});

export const collections = { books };
