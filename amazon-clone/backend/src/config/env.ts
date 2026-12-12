import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  CLIENT_URL: z.string().url().default('http://localhost:3000'),
  MONGODB_URI: z.string().optional(),
  JWT_SECRET: z.string().optional(),
  TRUST_PROXY: z.coerce.number().int().min(0).optional(),
})

export const env = envSchema.parse(process.env)
