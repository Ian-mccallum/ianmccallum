import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    slug: z.string(),
    category: z.enum(['AI & Engineering', 'Client Work', 'Entrepreneurship', 'Creative Work']),
    role: z.string(),
    dateRange: z.string().optional(),
    summary: z.string(),
    // Card text: two lead projects may say a full sentence, the rest a few words.
    label: z.string(),
    logo: image(),
    shot: image().optional(),
    phoneShot: image().optional(),
    archived: z.boolean().default(false),
    seoTitle: z.string().optional(),
    technologies: z.array(z.string()).default([]),
    website: z.url().optional(),
    websiteLabel: z.string().default('Visit site'),
    work: z.string().optional(),
    steps: z.array(z.object({ name: z.enum(['Find', 'Size', 'Fit']), text: z.string() })).default([]),
    win: z.object({ place: z.string(), event: z.string(), logo: z.string().optional(), logoAlt: z.string().optional(), partner: z.object({ name: z.string(), href: z.url() }).optional() }).optional(),
    bookACall: z.boolean().default(true),
    media: z.string().optional(),
    poster: z.string().optional(),
    awards: z.array(z.string()).default([]),
    decisions: z.array(z.string()).default([]),
    featuredOrder: z.number(),
    evidence: z.string(),
    socialImage: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    author: z.string(),
    slug: z.string(),
    socialImage: z.string(),
    imageAlt: z.string(),
    draft: z.boolean().default(false),
    schemaType: z.literal('BlogPosting').default('BlogPosting'),
  }),
});

export const collections = { projects, blog };
