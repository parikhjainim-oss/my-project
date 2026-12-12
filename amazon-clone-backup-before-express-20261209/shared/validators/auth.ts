import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().regex(/^[6-9]\d{9}$/).optional().or(z.literal('')),
  password: z.string().min(8).max(72),
})

export const loginSchema = z.object({
  email: z.string().trim().min(3).max(254),
  password: z.string().min(1).max(72),
})
