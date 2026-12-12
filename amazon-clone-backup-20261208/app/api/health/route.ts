import mongoose from 'mongoose'
import { apiJson } from '@/lib/server/api-response'
import { isDatabaseConfigured } from '@/lib/server/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  return apiJson({ status: 'ok', databaseConfigured: isDatabaseConfigured(), databaseState: mongoose.connection.readyState })
}
