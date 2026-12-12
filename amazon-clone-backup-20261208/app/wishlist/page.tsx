'use client'

import Link from 'next/link'
import { Heart, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { getProductById, products } from '@/lib/catalog'
import { useHydrated, useShop } from '@/store/shop'
import { ProductCard } from '@/components/product/product-card'

export default function WishlistPage() {
  const hydrated = useHydrated()
  const wishlistIds = useShop((s) => s.wishlist)
  const toggleWishlist = useShop((s) => s.toggleWishlist)
  const moveWishlistToCart = useShop((s) => s.moveWishlistToCart)

  const items = hydrated
    ? wishlistIds.map(getProductById).filter((p): p is NonNullable<typeof p> => Boolean(p))
    : []

  return (
    <main className="mx-auto max-w-[1500px] px-3 py-6 md:px-5">
      <div className="rounded-[4px] bg-card p-5 shadow-xs">
        <div className="mb-4 flex items-baseline justify-between border-b border-border pb-3">
          <h1 className="text-2xl font-bold text-foreground">Your Wish List</h1>
          <span className="text-sm text-muted-foreground">{items.length} items</span>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <Heart className="size-12 text-muted-foreground" aria-hidden />
            <h2 className="text-lg font-bold">Your Wish List is empty</h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Save items you love while browsing by clicking the heart icon on any product card.
            </p>
            <Link
              href="/s?tag=bestseller"
              className="mt-2 rounded-full bg-cta px-6 py-2 text-sm font-medium text-cta-foreground hover:bg-cta-hover"
            >
              Discover Best Sellers
            </Link>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {items.map((p) => (
              <li key={p.id} className="flex flex-col gap-2">
                <ProductCard product={p} showAdd={false} />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      moveWishlistToCart(p.id)
                      toast.success('Moved to cart')
                    }}
                    className="h-8 flex-1 rounded-full bg-cta text-xs font-medium text-cta-foreground hover:bg-cta-hover"
                  >
                    Move to cart
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleWishlist(p.id)
                      toast.success('Removed from Wish List')
                    }}
                    aria-label="Remove from Wish List"
                    className="flex size-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:bg-secondary hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <section className="mt-6 rounded-[4px] bg-card p-5 shadow-xs">
        <h2 className="mb-3 text-lg font-bold">Recommended for your Wish List</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 xl:grid-cols-6">
          {products.slice(0, 6).map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
