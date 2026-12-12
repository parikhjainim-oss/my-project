import 'server-only'

import { getProductBySlug, getRelated, searchProducts, type Product, type SearchParams } from '@/lib/catalog'

const API_ORIGIN = process.env.BACKEND_URL || 'http://localhost:5000'

async function requestBackend<T>(path: string): Promise<T> {
  const response = await fetch(new URL(path, API_ORIGIN), { cache: 'no-store' })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(typeof data.error === 'string' ? data.error : 'The backend request failed.')
  return data as T
}

function productShape(value: Record<string, unknown>): Product {
  return {
    id: String(value.id), slug: String(value.slug), name: String(value.name), brand: String(value.brand),
    category: String(value.category) as Product['category'], price: Number(value.price), mrp: Number(value.mrp),
    rating: Number(value.rating ?? 0), reviewCount: Number(value.reviewCount ?? 0), stock: Number(value.stock ?? 0),
    images: Array.isArray(value.images) ? value.images.map(String) : [],
    highlights: Array.isArray(value.highlights) ? value.highlights.map(String) : [], description: String(value.description ?? ''),
    specs: value.specs && typeof value.specs === 'object' ? value.specs as Record<string, string> : {},
    ...(value.variants && typeof value.variants === 'object' ? { variants: value.variants as Product['variants'] } : {}),
    tags: Array.isArray(value.tags) ? value.tags as Product['tags'] : [],
    addedAt: String(value.addedAt ?? new Date().toISOString()),
    reviews: Array.isArray(value.reviews) ? value.reviews as Product['reviews'] : [],
  }
}

function databaseConfigured() {
  return Boolean(process.env.MONGODB_URI?.trim())
}

export async function findProductBySlug(slug: string) {
  if (!databaseConfigured()) return getProductBySlug(slug)
  const result = await requestBackend<{ product: Record<string, unknown> }>(`/api/products/${encodeURIComponent(slug)}`)
  return productShape(result.product)
}

export async function getRelatedProducts(product: Product, limit = 8) {
  if (!databaseConfigured()) return getRelated(product, limit)
  const query = new URLSearchParams({ category: product.category, limit: String(limit + 1), sort: 'rating' })
  const result = await requestBackend<{ items: Record<string, unknown>[] }>(`/api/products?${query}`)
  return result.items.map(productShape).filter((item) => item.id !== product.id).slice(0, limit)
}

export async function searchCatalog(params: SearchParams) {
  if (!databaseConfigured()) return searchProducts(params)
  const query = new URLSearchParams()
  const add = (key: string, value: string | string[] | undefined) => {
    if (Array.isArray(value)) value.forEach((item) => query.append(key, item))
    else if (value !== undefined && value !== '') query.set(key, value)
  }
  add('q', params.k)
  add('category', params.category)
  add('brand', params.brand)
  add('minPrice', params.minPrice)
  add('maxPrice', params.maxPrice)
  add('rating', params.rating)
  add('discount', params.discount)
  add('inStock', params.inStock)
  add('tag', params.tag)
  add('sort', params.sort)
  add('page', params.page)
  query.set('limit', '12')
  const result = await requestBackend<{ items: Record<string, unknown>[]; total: number; page: number; pageCount: number }>(`/api/products?${query}`)
  return { ...result, items: result.items.map(productShape) }
}
