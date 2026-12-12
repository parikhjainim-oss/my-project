import { apiJson } from '@/lib/server/api-response'
import { getSessionUser } from '@/lib/server/auth'

export const dynamic = 'force-dynamic'

export async function GET() {
  return apiJson({ user: await getSessionUser() })
}
