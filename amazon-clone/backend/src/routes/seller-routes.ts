import { Router } from 'express'
import { applyAsSeller, getMySellerApplication } from '../controllers/seller-controller.js'
import { requireAuthentication } from '../middleware/authentication.js'
import { requireSameOrigin } from '../middleware/same-origin.js'
import rateLimit from 'express-rate-limit'
import { failure } from '../utils/api-response.js'

export const sellerRoutes = Router()
const sellerApplyLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 3,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => failure(res, 'Too many applications. Please try again later.', 429),
})

sellerRoutes.use(requireAuthentication)
sellerRoutes.get('/me', getMySellerApplication)
sellerRoutes.post('/apply', requireSameOrigin, sellerApplyLimiter, applyAsSeller)
