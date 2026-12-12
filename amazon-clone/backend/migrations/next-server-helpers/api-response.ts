import { NextResponse } from 'next/server'
import { DatabaseNotConfiguredError, DatabaseUnavailableError } from '@kartly/database/connection'

const noStore = { 'Cache-Control': 'no-store, max-age=0' }

export function apiJson(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: noStore })
}

export function apiError(message: string, status: number, details?: unknown) {
  return NextResponse.json({ error: message, ...(details ? { details } : {}) }, { status, headers: noStore })
}

export function handleApiError(error: unknown) {
  if (error instanceof DatabaseNotConfiguredError) {
    return apiError('Database is not configured. Add MONGODB_URI to .env.local to enable this feature.', 503)
  }
  if (error instanceof DatabaseUnavailableError) {
    return apiError('The database is temporarily unavailable. Check the connection and try again.', 503)
  }
  return apiError('The request could not be completed.', 500)
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json()
  } catch {
    return null
  }
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin) return true
  try {
    const requestOrigin = new URL(request.url).origin
    const allowedOrigin = process.env.CLIENT_URL?.trim()
    return new URL(origin).origin === requestOrigin || (!!allowedOrigin && new URL(origin).origin === new URL(allowedOrigin).origin)
  } catch {
    return false
  }
}
