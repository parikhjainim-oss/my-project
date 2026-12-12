import 'server-only'

import { connectDatabase, isDatabaseConfigured } from '@kartly/database/connection'
import { getProductBySlug, getRelated, searchProducts, type Product, type SearchParams } from '@/lib/catalog'
import { ProductModel } from '@kartly/database/models/Product'

function presentProduct(record: Record<string, unknown>): Product {
  return {
    id: String(record._id), slug: String(record.slug), name: String(record.name), brand: String(record.brand),
    category: String(record.category) as Product['category'], price: Number(record.price), mrp: Number(record.mrp),
    rating: Number(record.rating ?? 0), reviewCount: Number(record.reviewCount ?? 0), stock: Number(record.stock ?? 0),
    images: Array.isArray(record.images) ? record.images.map(String) : [],
    highlights: Array.isArray(record.highlights) ? record.highlights.map(String) : [], description: String(record.description ?? ''),
    specs: record.specs && typeof record.specs === 'object' ? record.specs as Record<string, string> : {},
    ...(record.variants && typeof record.variants === 'object' ? { variants: record.variants as Product['variants'] } : {}),
    tags: Array.isArray(record.tags) ? record.tags as Product['tags'] : [],
    addedAt: new Date(String(record.addedAt ?? record.createdAt ?? Date.now())).toISOString(),
    reviews: [],
  }
}

export async function findProductBySlug(slug: string) {
  if (!isDatabaseConfigured()) return getProductBySlug(slug)
  await connectDatabase()
  const record = await ProductModel.findOne({ slug, isActive: true }).lean()
  return record ? presentProduct(record as unknown as Record<string, unknown>) : undefined
}

export async function getRelatedProducts(product: Product, limit = 8) {
  if (!isDatabaseConfigured()) return getRelated(product, limit)
  await connectDatabase()
  const records = await ProductModel.find({ isActive: true, category: product.category, _id: { $ne: product.id } }).sort({ rating: -1 }).limit(limit).lean()
  return records.map((record) => presentProduct(record as unknown as Record<string, unknown>))
}

export async function searchCatalog(params: SearchParams) {
  if (!isDatabaseConfigured()) return searchProducts(params)
  await connectDatabase()
  const brands = params.brand ? (Array.isArray(params.brand) ? params.brand : [params.brand]) : []
  const page = Math.max(1, Math.floor(Number(params.page) || 1))
  const minPrice = Number(params.minPrice) || 0
  const maxPrice = Number(params.maxPrice) || Number.MAX_SAFE_INTEGER
  const minimumRating = Number(params.rating) || 0
  const filter: Record<string, unknown> = { isActive: true }
  if (params.k?.trim()) filter.$text = { $search: params.k.trim().slice(0, 120) }
  if (params.category) filter.category = params.category
  if (brands.length) filter.brand = { $in: brands.slice(0, 20) }
  if (params.tag && ['bestseller', 'deal', 'trending', 'new'].includes(params.tag)) filter.tags = params.tag
  filter.price = { $gte: minPrice, $lte: maxPrice }
  if (minimumRating) filter.rating = { $gte: Math.min(5, minimumRating) }
  if (params.inStock === '1') filter.stock = { $gt: 0 }
  const sort: Record<string, 1 | -1> = params.sort === 'price-asc' ? { price: 1 } : params.sort === 'price-desc' ? { price: -1 } : params.sort === 'rating' ? { rating: -1 } : params.sort === 'newest' ? { createdAt: -1 } : { reviewCount: -1 }
  const [records, total] = await Promise.all([
    ProductModel.find(filter).sort(sort).skip((page - 1) * 12).limit(12).lean(),
    ProductModel.countDocuments(filter),
  ])
  return { items: records.map((record) => presentProduct(record as unknown as Record<string, unknown>)), total, page, pageCount: Math.max(1, Math.ceil(total / 12)) }
}
