import { glob } from "astro/loaders"
import { defineCollection, reference, type SchemaContext } from "astro:content"
import { z } from "astro/zod"

const authors = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.md",
    base: "./src/content/authors",
  }),
  schema: z.object({
    name: z.string(),
    pronouns: z.string().optional(),
    avatar: z.url().or(z.string().startsWith("/")).optional(),
    bio: z.string().optional(),
    mail: z.email().optional(),
    socials: z.record(z.string(), z.url()).optional(),
  }),
})

const articleSchema = ({ image }: SchemaContext) =>
  z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    order: z.number().optional(),
    tags: z.array(z.string()).optional(),
    authors: z.array(reference("authors")),
    image: image().optional(),
    draft: z.boolean().optional(),
  })

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/blog" }),
  schema: articleSchema,
})

const notes = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/notes" }),
  schema: articleSchema,
})

const projects = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/projects" }),
  schema: (context) => articleSchema(context).extend({
    projectUrl: z.url({ protocol: /^https?$/ }).optional(),
  }),
})

export const collections = { blog, notes, authors, projects }
