import type { RequestHandler } from 'express'
import { env } from '../config/env.js'
import { failure } from '../utils/api-response.js'

export const requireSameOrigin: RequestHandler = (req, res, next) => {
  const origin = req.get('origin')
  if (origin && origin !== env.CLIENT_URL) return failure(res, 'Request origin is not allowed.', 403)
  next()
}
