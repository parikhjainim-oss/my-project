'use client'

import { useRouter } from 'next/navigation'
import { Check } from 'lucide-react'
import { toast } from 'sonner'
import { useHydrated, useShop } from '@/store/shop'
import { getProductById } from '@/lib/catalog'

export function AddToCartButton({
  productId,
  qty = 1,
  variant,
  size = 'md',
}: {
  productId: string
  qty?: number
  variant?: string
  size?: 'sm' | 'md'
}) {
  const router = useRouter()
  const hydrated = useHydrated()
  const inCart = useShop((s) => s.cart.some((i) => i.productId === productId)) && hydrated
  const add = useShop((s) => s.addToCart)

  return (
    <button
      type="button"
      onClick={() => {
        add(productId, qty, variant)
        const p = getProductById(productId)
        toast.success('Added to cart', {
          description: p?.name.split(/[|(]/)[0].trim(),
          action: { label: 'View cart', onClick: () => router.push('/cart') },
        })
      }}
      className={`flex w-full items-center justify-center gap-1.5 rounded-full bg-cta font-medium text-cta-foreground shadow-xs transition-colors hover:bg-cta-hover active:scale-[0.98] ${
        size === 'sm' ? 'h-8 text-xs' : 'h-10 text-sm'
      }`}
    >
      {inCart && <Check className="size-4" aria-hidden />}
      {inCart ? 'Add another' : 'Add to cart'}
    </button>
  )
}

export function BuyNowButton({ productId, qty = 1, variant }: { productId: string; qty?: number; variant?: string }) {
  const router = useRouter()
  const add = useShop((s) => s.addToCart)
  return (
    <button
      type="button"
      onClick={() => {
        add(productId, qty, variant)
        router.push('/checkout')
      }}
      className="flex h-10 w-full items-center justify-center rounded-full bg-buy text-sm font-medium text-cta-foreground shadow-xs transition-colors hover:bg-buy-hover active:scale-[0.98]"
    >
      Buy Now
    </button>
  )
}
