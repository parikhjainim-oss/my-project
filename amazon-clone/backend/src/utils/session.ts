import jwt from 'jsonwebtoken'
import type { CookieOptions, Response } from 'express'
import { env } from '../config/env.js'

export type SessionUser = { id: string; name: string; email: string; role: 'customer' | 'seller' | 'admin' }
const cookieName = 'kartly_session'

function secret() {
  if (!env.JWT_SECRET || env.JWT_SECRET.length < 32) throw new Error('AUTH_NOT_CONFIGURED')
  return env.JWT_SECRET
}

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: 7 * 24 * 60 * 60 * 1000,
}

export function createSession(res: Response, user: SessionUser) {
  const token = jwt.sign({ role: user.role }, secret(), { subject: user.id, issuer: 'kartly.in', audience: 'kartly-web', algorithm: 'HS256', expiresIn: '7d' })
  res.cookie(cookieName, token, cookieOptions)
}

export function clearSession(res: Response) {
  res.clearCookie(cookieName, { ...cookieOptions, maxAge: undefined })
}

export function readSession(token?: string) {
  if (!token) return null
  try {
    const payload = jwt.verify(token, secret(), { algorithms: ['HS256'], issuer: 'kartly.in', audience: 'kartly-web' })
    if (typeof payload === 'string' || typeof payload.sub !== 'string') return null
    return { id: payload.sub, role: payload.role }
  } catch {
    return null
  }
}
