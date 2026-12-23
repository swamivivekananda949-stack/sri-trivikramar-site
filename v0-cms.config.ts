import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const status = z.enum(['published', 'draft']).default('published')

export default defineConfig({
  collections: {
    pages: defineCollection({
      label: 'Pages',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        theme: z.enum(['heritage', 'global']),
        eyebrow: z.string().min(1),
        summary: z.string().min(1),
        heroImage: fields.image(),
        heroImageAlt: z.string().min(1),
        primaryCtaLabel: z.string().min(1),
        sectionTitle: z.string().min(1),
        sectionIntro: z.string().min(1),
        secondaryTitle: z.string().optional(),
        secondaryCopy: z.string().optional(),
        status,
      }),
    }),
    products: defineCollection({
      label: 'Products',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        category: z.enum(['Brass Lamps', 'Pooja Sets', 'Temple Bells', 'Idols', 'Incense', 'Art Collection', 'Wall Art', 'Temple Sculptures']),
        details: z.string().min(1),
        price: z.string().min(1),
        badge: z.string().optional(),
        image: fields.image(),
        imageAlt: z.string().min(1),
        featured: z.boolean().default(false),
        artCollection: z.boolean().default(false),
        sortOrder: z.number().default(0),
        status,
      }),
    }),
    features: defineCollection({
      label: 'Section cards',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        page: z.enum(['home', 'global', 'about']),
        group: z.enum(['departments', 'craft', 'divisions', 'capabilities']),
        description: z.string().min(1),
        eyebrow: z.string().optional(),
        image: fields.image().optional(),
        imageAlt: z.string().optional(),
        detail: z.string().optional(),
        sortOrder: z.number().default(0),
        status,
      }),
    }),
  },
})
