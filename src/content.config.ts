import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const stat = z.object({
  label: z.string(),
  value: z.string(),
});

const related = z.object({
  label: z.string(),
  href: z.string(),
});

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['universe', 'covenants', 'games', 'classes', 'world', 'manga']),
    kind: z.string().default('Article'),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    faction: z.string().optional(),
    factionKey: z.enum(['solari', 'umbri', 'terra', 'aether']).optional(),
    element: z.string().optional(),
    citadel: z.string().optional(),
    order: z.string().optional(),
    classes: z.array(z.string()).default([]),
    firstAppearance: z.string().optional(),
    stats: z.array(stat).default([]),
    related: z.array(related).default([]),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    sortOrder: z.number().default(100),
  }),
});

export const collections = { wiki };
