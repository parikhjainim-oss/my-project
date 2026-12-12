import type { RequestHandler } from 'express'
import { findActiveUser, authenticateCustomer, registerCustomer } from '../services/auth-service.js'
import { clearSession, createSession, readSession } from '../utils/session.js'
import { failure, success } from '../utils/api-response.js'
import { loginSchema, registerSchema } from '../validators/index.js'

export const register: RequestHandler = async (req, res, next) => {
  const parsed = registerSchema.safeParse(req.body)
  if (!parsed.success) return failure(res, 'Check the form fields and try again.', 400, parsed.error.flatten().fieldErrors)
  try {
    const user = await registerCustomer(parsed.data)
    createSession(res, user)
    return success(res, { user }, 201)
  } catch (error) { next(error) }
}

export const login: RequestHandler = async (req, res, next) => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) return failure(res, 'Enter your email or mobile number and password.', 400)
  try {
    const user = await authenticateCustomer(parsed.data.email, parsed.data.password)
    if (!user) return failure(res, 'Email/mobile number or password is incorrect.', 401)
    createSession(res, user)
    return success(res, { user })
  } catch (error) { next(error) }
}

export const logout: RequestHandler = (_req, res) => {
  clearSession(res)
  return success(res, { success: true })
}

export const me: RequestHandler = async (req, res, next) => {
  const session = readSession(req.cookies?.kartly_session)
  if (!session) return success(res, { user: null })
  try {
    return success(res, { user: await findActiveUser(session.id) })
  } catch (error) { next(error) }
}
