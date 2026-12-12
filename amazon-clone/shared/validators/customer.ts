import { z } from 'zod'

export const addressSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/).or(z.literal('')).optional(),
  pincode: z.string().regex(/^[1-9]\d{5}$/),
  line1: z.string().trim().min(4).max(160),
  line2: z.string().trim().max(160).optional().default(''),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
})
