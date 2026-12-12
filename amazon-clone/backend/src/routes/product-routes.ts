import { Router } from 'express'
import { getCategories, getProduct, getProducts } from '../controllers/product-controller.js'

export const productRoutes = Router()
productRoutes.get('/categories', getCategories)
productRoutes.get('/products', getProducts)
productRoutes.get('/products/:slug', getProduct)
