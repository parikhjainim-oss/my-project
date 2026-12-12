import { productQuerySchema } from '@kartly/shared/validators/products'
import { connectDatabase } from '@kartly/database/connection'
import { apiError, apiJson, handleApiError } from '@/lib/server/api-response'
import { ProductModel } from '@kartly/database/models/Product'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const parsed = productQuerySchema.safeParse(Object.fromEntries(new URL(request.url).searchParams))
  if (!parsed.success) return apiError('Invalid product search options.', 400)
  const q = parsed.data
  if (q.minPrice !== undefined && q.maxPrice !== undefined && q.minPrice > q.maxPrice) return apiError('Minimum price cannot exceed maximum price.', 400)
  try {
    await connectDatabase()
    const filter: Record<string, unknown> = { isActive: true }
    if (q.category) filter.category = q.category
    if (q.brand) filter.brand = q.brand
    if (q.tag) filter.tags = q.tag
    if (q.q) filter.$text = { $search: q.q }
    if (q.minPrice !== undefined || q.maxPrice !== undefined) filter.price = { ...(q.minPrice !== undefined ? { $gte: q.minPrice } : {}), ...(q.maxPrice !== undefined ? { $lte: q.maxPrice } : {}) }
    const sort: Record<string, 1 | -1> = q.sort === 'price-asc' ? { price: 1 } : q.sort === 'price-desc' ? { price: -1 } : q.sort === 'rating' ? { rating: -1 } : { createdAt: -1 }
    const [items, total] = await Promise.all([
      ProductModel.find(filter).sort(sort).skip((q.page - 1) * q.limit).limit(q.limit).lean(),
      ProductModel.countDocuments(filter),
    ])
    return apiJson({ items, total, page: q.page, pageCount: Math.ceil(total / q.limit) })
  } catch (error) {
    return handleApiError(error)
  }
}
