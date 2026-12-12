import { z } from 'zod'

export const sellerApplicationSchema = z.object({
  storeName: z.string().trim().min(2).max(100),
  description: z.string().trim().min(20).max(2000),
  businessEmail: z.string().trim().email().max(254),
  phone: z.string().regex(/^[6-9]\d{9}$/),
})
