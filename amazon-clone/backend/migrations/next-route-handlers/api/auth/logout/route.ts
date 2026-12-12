import { apiError, apiJson, isSameOrigin } from '@/lib/server/api-response'
import { endSession } from '@/lib/server/auth'

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return apiError('Request origin is not allowed.', 403)
  await endSession()
  return apiJson({ success: true })
}
