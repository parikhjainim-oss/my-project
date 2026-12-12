import { CategoryModel } from '@kartly/database/models/Category'
import { ProductModel } from '@kartly/database/models/Product'
import { connectDatabase } from '../config/database.js'
import type { productQuerySchema } from '../validators/index.js'
import type { z } from 'zod'

type ProductQuery = z.infer<typeof productQuerySchema>

function toProductDto(input: Record<string, unknown>) {
  const created = input.addedAt ?? input.createdAt
  return {
    id: String(input._id), slug: String(input.slug), name: String(input.name), brand: String(input.brand),
    category: String(input.category), price: Number(input.price), mrp: Number(input.mrp),
    rating: Number(input.rating ?? 0), reviewCount: Number(input.reviewCount ?? 0), stock: Number(input.stock ?? 0),
    images: Array.isArray(input.images) ? input.images.map(String) : [],
    highlights: Array.isArray(input.highlights) ? input.highlights.map(String) : [],
    description: String(input.description ?? ''),
    specs: input.specs && typeof input.specs === 'object' ? input.specs : {},
    ...(input.variants && typeof input.variants === 'object' ? { variants: input.variants } : {}),
    tags: Array.isArray(input.tags) ? input.tags : [],
    addedAt: created instanceof Date ? created.toISOString() : String(created ?? new Date().toISOString()),
    reviews: [],
  }
}

export async function listProducts(query: ProductQuery) {
  await connectDatabase()
  const filter: Record<string, unknown> = { isActive: true }
  if (query.q) filter.$text = { $search: query.q }
  if (query.category) filter.category = query.category
  if (query.brand) filter.brand = Array.isArray(query.brand) ? { $in: query.brand } : query.brand
  if (query.tag) filter.tags = query.tag
  if (query.minPrice !== undefined || query.maxPrice !== undefined) filter.price = {
    ...(query.minPrice !== undefined ? { $gte: query.minPrice } : {}),
    ...(query.maxPrice !== undefined ? { $lte: query.maxPrice } : {}),
  }
  if (query.rating !== undefined) filter.rating = { $gte: query.rating }
  if (query.inStock === '1') filter.stock = { $gt: 0 }
  if (query.discount !== undefined) filter.discount = { $gte: query.discount }

  const sort: Record<string, 1 | -1> = query.sort === 'price-asc' ? { price: 1 }
    : query.sort === 'price-desc' ? { price: -1 }
      : query.sort === 'rating' ? { rating: -1 }
        : query.sort === 'newest' ? { createdAt: -1 }
          : query.sort === 'featured' ? { featured: -1, reviewCount: -1 }
            : { reviewCount: -1 }
  const [records, total] = await Promise.all([
    ProductModel.find(filter).sort(sort).skip((query.page - 1) * query.limit).limit(query.limit).lean(),
    ProductModel.countDocuments(filter),
  ])
  return {
    items: records.map((record) => toProductDto(record as unknown as Record<string, unknown>)),
    total,
    page: query.page,
    pageCount: Math.ceil(total / query.limit),
  }
}

export async function findProduct(slug: string) {
  await connectDatabase()
  const record = await ProductModel.findOne({ slug, isActive: true }).lean()
  return record ? toProductDto(record as unknown as Record<string, unknown>) : null
}

export async function listCategories() {
  await connectDatabase()
  return CategoryModel.find({ isActive: true }).sort({ name: 1 }).select('name slug description image parentCategory').lean()
}
