import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const files = (name: string) => glob({ base: `./src/content/${name}`, pattern: '**/[^_]*.{md,mdx}' });
const link = z.url().optional();

export const collections = {
  projects: defineCollection({
    loader: files('projects'),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      tags: z.array(z.string()).default([]),
      youtube: z.string().optional(), // video ID only
      video: z.string().optional(), // e.g. /videos/demo.mp4 (max 25 MiB)
      live: link,
      github: link,
      order: z.number().default(100), // lower shows first
      sample: z.boolean().default(false),
    }),
  }),
  blog: defineCollection({
    loader: files('blog'),
    schema: z.object({
      title: z.string(),
      description: z.string().default(''),
      date: z.coerce.date(),
      url: link, // set for a post hosted elsewhere
      by: z.string().optional(), // set for someone else's blog you recommend
      sample: z.boolean().default(false),
    }),
  }),
  books: defineCollection({
    loader: files('books'),
    schema: z.object({
      title: z.string(),
      author: z.string(),
      amazon: link,
      flipkart: link,
      order: z.number().default(100),
      sample: z.boolean().default(false),
    }),
  }),
  papers: defineCollection({
    loader: files('papers'),
    schema: z.object({
      title: z.string(),
      authors: z.string(),
      year: z.number(),
      url: link, // arXiv / DOI / publisher page
      pdf: z.string().optional(), // /papers/file.pdf, only if you may share it
      sample: z.boolean().default(false),
    }),
  }),
};
