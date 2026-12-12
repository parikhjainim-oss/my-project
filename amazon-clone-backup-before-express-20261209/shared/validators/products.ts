import { z } from 'zod'

export const productQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  category: z.string().trim().toLowerCase().max(60).optional(),
  brand: z.string().trim().max(80).optional(),
  tag: z.enum(['bestseller', 'deal', 'trending', 'new']).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  sort: z.enum(['price-asc', 'price-desc', 'rating', 'newest']).default('newest'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(48).default(24),
})
