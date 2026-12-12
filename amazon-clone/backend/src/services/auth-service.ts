import { compare, hash } from 'bcryptjs'
import { UserModel } from '@kartly/database/models/User'
import { connectDatabase } from '../config/database.js'
import type { SessionUser } from '../utils/session.js'

export async function registerCustomer(input: { name: string; email: string; phone?: string; password: string }): Promise<SessionUser> {
  await connectDatabase()
  const passwordHash = await hash(input.password, 12)
  const user = await UserModel.create({
    name: input.name,
    email: input.email.toLowerCase(),
    phone: input.phone || undefined,
    passwordHash,
    role: 'customer',
  })
  return { id: String(user._id), name: user.name, email: user.email, role: user.role }
}

export async function authenticateCustomer(identifier: string, password: string): Promise<SessionUser | null> {
  await connectDatabase()
  const normalized = identifier.toLowerCase()
  const user = await UserModel.findOne(normalized.includes('@') ? { email: normalized } : { phone: normalized }).select('+passwordHash')
  if (!user || user.accountStatus !== 'active' || !(await compare(password, user.passwordHash))) return null
  return { id: String(user._id), name: user.name, email: user.email, role: user.role }
}

export async function findActiveUser(id: string): Promise<SessionUser | null> {
  await connectDatabase()
  const user = await UserModel.findById(id).select('name email role accountStatus').lean()
  if (!user || user.accountStatus !== 'active') return null
  return { id: String(user._id), name: user.name, email: user.email, role: user.role }
}
