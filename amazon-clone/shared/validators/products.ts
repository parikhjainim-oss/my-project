import { z } from 'zod'

export const productQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  category: z.string().trim().toLowerCase().max(60).optional(),
  brand: z.union([z.string().trim().max(80), z.array(z.string().trim().max(80)).max(20)]).optional(),
  tag: z.enum(['bestseller', 'deal', 'trending', 'new']).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  rating: z.coerce.number().min(0).max(5).optional(),
  discount: z.coerce.number().min(0).max(100).optional(),
  inStock: z.enum(['0', '1']).optional(),
  sort: z.enum(['featured', 'price-asc', 'price-desc', 'popularity', 'rating', 'newest']).default('featured'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(48).default(24),
})
