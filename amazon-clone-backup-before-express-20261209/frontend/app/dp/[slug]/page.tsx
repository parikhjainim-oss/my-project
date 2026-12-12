import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { findProductBySlug, getRelatedProducts } from '@/lib/server/product-catalog'
import { ProductDetailView } from '@/components/product/product-detail-view'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await findProductBySlug(slug)
  if (!product) return { title: 'Product not found' }
  return {
    title: product.name.split(/[|(]/)[0].trim(),
    description: product.description,
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = await findProductBySlug(slug)
  if (!product) notFound()
  const related = await getRelatedProducts(product, 8)
  return <ProductDetailView product={product} related={related} />
}
