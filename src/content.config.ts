import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().default('Brazilian SEO Agency Team'),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    client: z.string(),
    industry: z.string(),
    duration: z.string(),
    pubDate: z.coerce.date(),
    results: z.object({
      traffic: z.string(),
      rankings: z.string(),
      conversions: z.string(),
    }),
  }),
});

export const collections = { blog, 'case-studies': caseStudies };
