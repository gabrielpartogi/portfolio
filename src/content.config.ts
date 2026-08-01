import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.string(),
    tags: z.array(z.string()),
    diagram: z.string().optional(),
    repo: z.string().optional(),
    status: z.enum(['live', 'internal', 'archived']),
    highlights: z.object({
      problem: z.string(),
      aiRole: z.string(),
      outcome: z.string(),
    }),
  }),
});

export const collections = { projects };
