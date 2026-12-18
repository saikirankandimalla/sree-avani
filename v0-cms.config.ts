import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog articles',
      schema: defaultSchema.extend({ category: z.string().default('Property guide'), author: z.string().optional() }),
    }),
    reviews: defineCollection({
      label: 'Customer reviews',
      schema: defaultSchema.extend({ customerName: z.string().optional(), location: z.string().optional(), isSample: z.boolean().default(false) }),
    }),
    projects: defineCollection({
      label: 'Projects',
      schema: defaultSchema.extend({
        location: z.string(),
        projectType: z.string(),
        projectStatus: z.string().default('Ongoing Project'),
        sortOrder: z.number(),
        imageAlt: z.string(),
        highlights: z.array(z.string()).default([]),
      }),
    }),
  },
})
