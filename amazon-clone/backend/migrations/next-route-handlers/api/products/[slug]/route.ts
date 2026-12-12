import { connectDatabase } from '@kartly/database/connection'
import { apiError, apiJson, handleApiError } from '@/lib/server/api-response'
import { ProductModel } from '@kartly/database/models/Product'

export const dynamic = 'force-dynamic'

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 180) return apiError('Invalid product slug.', 400)
  try {
    await connectDatabase()
    const product = await ProductModel.findOne({ slug, isActive: true }).lean()
    if (!product) return apiError('Product not found.', 404)
    return apiJson({ product })
  } catch (error) {
    return handleApiError(error)
  }
}
