'use client'

import { Heart } from 'lucide-react'
import { toast } from 'sonner'
import { useHydrated, useShop } from '@/store/shop'

export function WishlistButton({ productId, withLabel = false }: { productId: string; withLabel?: boolean }) {
  const hydrated = useHydrated()
  const inList = useShop((s) => s.wishlist.includes(productId)) && hydrated
  const toggle = useShop((s) => s.toggleWishlist)

  return (
    <button
      type="button"
      onClick={() => {
        toggle(productId)
        toast.success(inList ? 'Removed from Wish List' : 'Added to Wish List')
      }}
      aria-pressed={inList}
      aria-label={inList ? 'Remove from Wish List' : 'Add to Wish List'}
      className={
        withLabel
          ? 'flex h-9 w-full items-center justify-center gap-2 rounded-full border border-input bg-card text-sm shadow-xs transition-colors hover:bg-muted'
          : 'flex size-8 items-center justify-center rounded-full bg-card/90 shadow-sm ring-1 ring-border transition-transform hover:scale-110'
      }
    >
      <Heart className={`size-4 ${inList ? 'fill-deal text-deal' : 'text-muted-foreground'}`} aria-hidden />
      {withLabel && (inList ? 'In your Wish List' : 'Add to Wish List')}
    </button>
  )
}
