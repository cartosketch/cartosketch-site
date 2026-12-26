import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articles = defineCollection({
  loader: glob({
    pattern: "{blog,gallery,guides}/*/*.md",
    base: "./content",
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.string().optional(),
    updated: z.coerce.string().optional(),
    category: z.string().optional(),
    readingTime: z.coerce.string().optional(),
    author: z.string().optional(),
    useCaseSlug: z.string().optional(),
    aiDisclosure: z.string().optional(),
    coverImage: z.string().optional(),
    ctaHref: z
      .string()
      .regex(/^\/(?![\\/])/)
      .optional(),
  }),
});
export const collections = { articles };
