import rateLimit from 'express-rate-limit'
import { failure } from '../utils/api-response.js'

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => failure(res, 'Too many sign-in attempts. Please wait and try again.', 429),
})

export const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => failure(res, 'Too many account creation attempts. Please wait and try again.', 429),
})
