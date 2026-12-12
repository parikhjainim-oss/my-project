import type { NextFunction, Request, Response } from 'express'
import { UserModel } from '@kartly/database/models/User'
import { connectDatabase } from '../config/database.js'
import { readSession } from '../utils/session.js'
import { failure } from '../utils/api-response.js'

declare global {
  namespace Express {
    interface Request { currentUser?: { id: string; name: string; email: string; role: 'customer' | 'seller' | 'admin' } }
  }
}

export async function requireAuthentication(req: Request, res: Response, next: NextFunction) {
  try {
    const session = readSession(req.cookies?.kartly_session)
    if (!session) return failure(res, 'Sign in to continue.', 401)
    await connectDatabase()
    const user = await UserModel.findById(session.id).select('name email role accountStatus').lean()
    if (!user || user.accountStatus !== 'active') return failure(res, 'This account cannot access the requested resource.', 403)
    req.currentUser = { id: String(user._id), name: user.name, email: user.email, role: user.role }
    next()
  } catch (error) { next(error) }
}

export function allowRoles(...roles: Array<'customer' | 'seller' | 'admin'>) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.currentUser || !roles.includes(req.currentUser.role)) return failure(res, 'You are not allowed to perform this action.', 403)
    next()
  }
}
