import { compare } from 'bcryptjs'
import { z } from 'zod'
import { connectDatabase } from '@/lib/server/db'
import { apiError, apiJson, handleApiError, isSameOrigin, readJson } from '@/lib/server/api-response'
import { startSession } from '@/lib/server/auth'
import { isRateLimited } from '@/lib/server/rate-limit'
import { UserModel } from '@/server/models/User'

const schema = z.object({ email: z.string().trim().min(3).max(254), password: z.string().min(1).max(72) })

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return apiError('Request origin is not allowed.', 403)
  if (isRateLimited(request, 'login', 10, 15 * 60_000)) return apiError('Too many attempts. Please wait and try again.', 429)
  const parsed = schema.safeParse(await readJson(request))
  if (!parsed.success) return apiError('Enter your email or mobile number and password.', 400)
  try {
    await connectDatabase()
    const identifier = parsed.data.email.toLowerCase()
    const user = await UserModel.findOne(identifier.includes('@') ? { email: identifier } : { phone: identifier }).select('+passwordHash')
    if (!user || user.accountStatus !== 'active' || !(await compare(parsed.data.password, user.passwordHash))) return apiError('Email/mobile number or password is incorrect.', 401)
    const safeUser = { id: String(user._id), name: user.name, email: user.email, role: user.role as 'customer' | 'seller' | 'admin' }
    await startSession(safeUser)
    return apiJson({ user: safeUser })
  } catch (error) {
    return handleApiError(error)
  }
}
