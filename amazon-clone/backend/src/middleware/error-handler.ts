import type { ErrorRequestHandler, RequestHandler } from 'express'
import { DatabaseNotConfiguredError, DatabaseUnavailableError } from '../config/database.js'
import { failure } from '../utils/api-response.js'

export const notFoundHandler: RequestHandler = (req, res) => failure(res, `Route ${req.method} ${req.path} was not found.`, 404)

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof DatabaseNotConfiguredError) return failure(res, 'Database is not configured. Copy the example settings to frontend/.env.local and set MONGODB_URI.', 503)
  if (error instanceof DatabaseUnavailableError) return failure(res, 'The database is temporarily unavailable. Check the connection and try again.', 503)
  if (error instanceof Error && error.message === 'AUTH_NOT_CONFIGURED') return failure(res, 'Authentication is not configured. Set a private JWT_SECRET in frontend/.env.local.', 503)
  if (error && typeof error === 'object' && 'code' in error && error.code === 11000) return failure(res, 'An account with those details already exists.', 409)
  if (error && typeof error === 'object' && 'type' in error && error.type === 'entity.too.large') return failure(res, 'Request body is too large.', 413)
  if (error instanceof SyntaxError) return failure(res, 'Request body must contain valid JSON.', 400)
  console.error('API request failed:', error instanceof Error ? error.message : 'unknown error')
  return failure(res, 'The request could not be completed.', 500)
}
