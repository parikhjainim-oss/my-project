import { hash } from 'bcryptjs'
import { z } from 'zod'
import { connectDatabase } from '@/lib/server/db'
import { apiError, apiJson, handleApiError, isSameOrigin, readJson } from '@/lib/server/api-response'
import { startSession } from '@/lib/server/auth'
import { isRateLimited } from '@/lib/server/rate-limit'
import { UserModel } from '@/server/models/User'

const schema = z.object({ name: z.string().trim().min(2).max(100), email: z.string().trim().email().max(254), phone: z.string().regex(/^[6-9]\d{9}$/).optional().or(z.literal('')), password: z.string().min(8).max(72) })

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return apiError('Request origin is not allowed.', 403)
  if (isRateLimited(request, 'register', 5, 15 * 60_000)) return apiError('Too many attempts. Please wait and try again.', 429)
  const parsed = schema.safeParse(await readJson(request))
  if (!parsed.success) return apiError('Check the form fields and try again.', 400, parsed.error.flatten().fieldErrors)
  try {
    await connectDatabase()
    const email = parsed.data.email.toLowerCase()
    const phone = parsed.data.phone || undefined
    const passwordHash = await hash(parsed.data.password, 12)
    const user = await UserModel.create({ name: parsed.data.name, email, phone, passwordHash, role: 'customer' })
    const safeUser = { id: String(user._id), name: user.name, email: user.email, role: user.role as 'customer' }
    await startSession(safeUser)
    return apiJson({ user: safeUser }, 201)
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 11000) return apiError('An account with those details already exists.', 409)
    return handleApiError(error)
  }
}
