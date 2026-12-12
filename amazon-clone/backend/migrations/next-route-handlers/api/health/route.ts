import { databaseState, isDatabaseConfigured } from '@kartly/database/connection'
import { apiJson } from '@/lib/server/api-response'

export const dynamic = 'force-dynamic'

export async function GET() {
  return apiJson({ status: 'ok', databaseConfigured: isDatabaseConfigured(), databaseState: databaseState() })
}
