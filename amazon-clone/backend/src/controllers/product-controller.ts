import type { RequestHandler } from 'express'
import { listCategories, listProducts, findProduct } from '../services/product-service.js'
import { productQuerySchema } from '../validators/index.js'
import { failure, success } from '../utils/api-response.js'

export const getProducts: RequestHandler = async (req, res, next) => {
  const parsed = productQuerySchema.safeParse(req.query)
  if (!parsed.success) return failure(res, 'Invalid product search options.', 400, parsed.error.flatten().fieldErrors)
  if (parsed.data.minPrice !== undefined && parsed.data.maxPrice !== undefined && parsed.data.minPrice > parsed.data.maxPrice) {
    return failure(res, 'Minimum price cannot exceed maximum price.', 400)
  }
  try { return success(res, await listProducts(parsed.data)) } catch (error) { next(error) }
}

export const getProduct: RequestHandler = async (req, res, next) => {
  const slug = req.params.slug
  if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 180) return failure(res, 'Invalid product slug.', 400)
  try {
    const product = await findProduct(slug)
    return product ? success(res, { product }) : failure(res, 'Product not found.', 404)
  } catch (error) { next(error) }
}

export const getCategories: RequestHandler = async (_req, res, next) => {
  try { return success(res, { items: await listCategories() }) } catch (error) { next(error) }
}
