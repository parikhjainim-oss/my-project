import { hash } from 'bcryptjs'
import { registerSchema } from '@kartly/shared/validators/auth'
import { connectDatabase } from '@kartly/database/connection'
import { apiError, apiJson, handleApiError, isSameOrigin, readJson } from '@/lib/server/api-response'
import { startSession } from '@/lib/server/auth'
import { isRateLimited } from '@/lib/server/rate-limit'
import { UserModel } from '@kartly/database/models/User'

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return apiError('Request origin is not allowed.', 403)
  if (isRateLimited(request, 'register', 5, 15 * 60_000)) return apiError('Too many attempts. Please wait and try again.', 429)
  const parsed = registerSchema.safeParse(await readJson(request))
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
