'use client'

import { useHydrated, useShop } from '@/store/shop'
import { getProductById, type Product } from '@/lib/catalog'
import { ProductRail } from '@/components/product/product-rail'

export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const hydrated = useHydrated()
  const ids = useShop((s) => s.recentlyViewed)
  if (!hydrated) return null
  const items = ids
    .filter((id) => id !== excludeId)
    .map(getProductById)
    .filter((p): p is Product => Boolean(p))
  if (!items.length) return null
  return <ProductRail title="Your browsing history" products={items} />
}
