import type { Response } from 'express'

export function success<T>(res: Response, data: T, status = 200) {
  return res.status(status).json(data)
}

export function failure(res: Response, message: string, status: number, details?: unknown) {
  return res.status(status).json({ error: message, ...(details ? { details } : {}) })
}
