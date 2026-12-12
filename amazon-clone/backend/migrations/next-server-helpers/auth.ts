import { cookies } from 'next/headers'
import jwt from 'jsonwebtoken'
import { UserModel } from '@kartly/database/models/User'

const COOKIE_NAME = 'kartly_session'
const ISSUER = 'kartly.in'
const AUDIENCE = 'kartly-web'

function secret() {
  const value = process.env.JWT_SECRET
  if (!value || value.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters.')
  return value
}

export type SessionUser = { id: string; name: string; email: string; role: 'customer' | 'seller' | 'admin' }

export async function startSession(user: SessionUser) {
  const token = jwt.sign({ sub: user.id, role: user.role }, secret(), { algorithm: 'HS256', expiresIn: '7d', issuer: ISSUER, audience: AUDIENCE })
  const jar = await cookies()
  jar.set(COOKIE_NAME, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7 })
}

export async function endSession() {
  const jar = await cookies()
  jar.set(COOKIE_NAME, '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 0 })
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value
  if (!token) return null
  try {
    const payload = jwt.verify(token, secret(), { algorithms: ['HS256'], issuer: ISSUER, audience: AUDIENCE })
    if (typeof payload === 'string' || typeof payload.sub !== 'string') return null
    const user = await UserModel.findById(payload.sub).select('name email role accountStatus').lean()
    if (!user || user.accountStatus !== 'active') return null
    return { id: String(user._id), name: user.name, email: user.email, role: user.role }
  } catch {
    return null
  }
}
