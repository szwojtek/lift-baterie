import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** Shorter variant for the <title> tag when the H1 title exceeds ~60 chars. */
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    /**
     * Service page the article leads to: a `to` from config/services.ts. No default, and the match
     * is checked in [slug].astro rather than here: Astro caches validated entries and would not
     * re-check them after a change in services.ts alone.
     */
    ctaPath: z.string(),
  }),
});

export const collections = { blog };
