import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    status: z.enum(["published", "in-progress", "academic", "proposal"]),
    technologies: z.array(z.string()),
    repository: z.url().optional(),
    demo: z.url().optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    category: z.string(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});

export const collections = { projects, notes };
