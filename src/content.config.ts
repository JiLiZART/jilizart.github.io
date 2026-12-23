import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.coerce.date(),
    tag: z.enum(["Engineering", "Open source", "Process", "Craft"]),
    readTime: z.string(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { posts };
