import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const entries = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/entries', generateId: ({entry}) => entry.replace(/\.md$/, '') }), schema: z.object({
 key: z.string(), locale: z.enum(['en-US','pt-BR']), section: z.enum(['systems','elements','sandbox','research','notes','initiatives']),
 slug: z.string(), title: z.string(), summary: z.string(), topics: z.array(z.string()), related: z.array(z.string()).default([]),
 published: z.boolean().default(false), approved: z.boolean().default(false), date: z.coerce.date(), updated: z.coerce.date().optional(),
 author: z.string(), attribution: z.string(), sourceLocale: z.enum(['en-US','pt-BR']), translated: z.boolean().default(false),
 availability: z.string().optional(), links: z.array(z.object({label:z.string(),url:z.url()})).default([]),
 instrument: z.enum(['text-workbench','relationship-graph','morphogenesis']).optional(),
 }) });
export const collections = { entries };
