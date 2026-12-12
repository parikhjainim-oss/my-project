'use client'

import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, ShoppingBag, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { getProductById, products } from '@/lib/catalog'
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD, formatINR } from '@/lib/format'
import { useHydrated, useShop } from '@/store/shop'
import { ProductRail } from '@/components/product/product-rail'

export default function CartPage() {
  const hydrated = useHydrated()
  const cart = useShop((s) => s.cart)
  const saved = useShop((s) => s.saved)
  const setQty = useShop((s) => s.setQty)
  const removeFromCart = useShop((s) => s.removeFromCart)
  const saveForLater = useShop((s) => s.saveForLater)
  const moveSavedToCart = useShop((s) => s.moveSavedToCart)
  const removeSaved = useShop((s) => s.removeSaved)
  const addToCart = useShop((s) => s.addToCart)

  const items = hydrated
    ? cart
        .map((c) => ({ ...c, product: getProductById(c.productId) }))
        .filter((x): x is { productId: string; qty: number; variant?: string; product: NonNullable<ReturnType<typeof getProductById>> } => Boolean(x.product))
    : []

  const savedProducts = hydrated
    ? saved.map(getProductById).filter((p): p is NonNullable<typeof p> => Boolean(p))
    : []

  const itemCount = items.reduce((sum, i) => sum + i.qty, 0)
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)
  const freeShipping = subtotal >= FREE_DELIVERY_THRESHOLD
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal)

  return (
    <main className="mx-auto max-w-[1500px] px-3 py-5 md:px-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Cart Items & Saved */}
        <div className="flex flex-col gap-5 lg:col-span-9">
          <section className="rounded-[4px] bg-card p-5 shadow-xs">
            <div className="flex items-baseline justify-between border-b border-border pb-3">
              <h1 className="text-2xl font-medium text-foreground">
                {items.length === 0 ? 'Your Kartly Cart is empty.' : 'Shopping Cart'}
              </h1>
              {items.length > 0 && <span className="hidden text-xs text-muted-foreground sm:block">Price</span>}
            </div>

            {items.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-10 text-center">
                <ShoppingBag className="size-12 text-muted-foreground" aria-hidden />
                <p className="text-sm text-muted-foreground">
                  Check your Saved for later items below or continue shopping great deals on Kartly.in.
                </p>
                <div className="mt-2 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/s?tag=deal"
                    className="rounded-full bg-cta px-6 py-2 text-sm font-medium text-cta-foreground hover:bg-cta-hover"
                  >
                    Shop Today&apos;s Deals
                  </Link>
                  <Link
                    href="/wishlist"
                    className="rounded-full border border-border bg-card px-6 py-2 text-sm font-medium hover:bg-secondary"
                  >
                    View Wish List
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <ul className="divide-y divide-border">
                  {items.map((item) => (
                    <li key={`${item.productId}-${item.variant ?? ''}`} className="flex flex-col gap-4 py-4 sm:flex-row">
                      <Link
                        href={`/dp/${item.product.slug}`}
                        className="relative mx-auto size-36 shrink-0 overflow-hidden rounded-sm bg-[#f7f7f7] sm:mx-0"
                      >
                        <Image
                          src={item.product.images[0] || '/placeholder.svg'}
                          alt={item.product.name}
                          fill
                          sizes="144px"
                          className="object-contain p-3 mix-blend-multiply"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col gap-1">
                        <div className="flex items-start justify-between gap-4">
                          <Link
                            href={`/dp/${item.product.slug}`}
                            className="line-clamp-2 text-base font-medium leading-snug text-foreground hover:text-link-hover"
                          >
                            {item.product.name}
                          </Link>
                          <p className="shrink-0 text-lg font-bold text-foreground sm:hidden">
                            {formatINR(item.product.price * item.qty)}
                          </p>
                        </div>

                        <p className="text-xs font-medium text-success">In stock</p>
                        <p className="text-xs text-muted-foreground">Eligible for FREE Shipping</p>
                        {item.variant && (
                          <p className="text-xs text-foreground">
                            <span className="font-semibold">{item.product.variants?.label ?? 'Option'}:</span> {item.variant}
                          </p>
                        )}

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                          <label className="flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 shadow-xs">
                            <span className="text-muted-foreground">Qty:</span>
                            <select
                              value={item.qty}
                              onChange={(e) => setQty(item.productId, Number(e.target.value))}
                              className="bg-transparent font-bold outline-none"
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                                <option key={n} value={n}>
                                  {n}
                                </option>
                              ))}
                            </select>
                          </label>

                          <span className="text-border">|</span>
                          <button
                            type="button"
                            onClick={() => {
                              removeFromCart(item.productId)
                              toast.success('Removed from cart')
                            }}
                            className="flex items-center gap-1 text-link hover:text-link-hover hover:underline"
                          >
                            <Trash2 className="size-3.5" aria-hidden />
                            Delete
                          </button>

                          <span className="text-border">|</span>
                          <button
                            type="button"
                            onClick={() => {
                              saveForLater(item.productId)
                              toast.success('Saved for later')
                            }}
                            className="text-link hover:text-link-hover hover:underline"
                          >
                            Save for later
                          </button>

                          <span className="text-border">|</span>
                          <Link
                            href={`/s?category=${item.product.category}`}
                            className="text-link hover:text-link-hover hover:underline"
                          >
                            See more like this
                          </Link>
                        </div>
                      </div>

                      <div className="hidden shrink-0 text-right sm:block">
                        <p className="text-lg font-bold text-foreground">
                          {formatINR(item.product.price * item.qty)}
                        </p>
                        {item.qty > 1 && (
                          <p className="text-xs text-muted-foreground">({formatINR(item.product.price)} each)</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-border pt-3 text-right text-lg">
                  Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'}):{' '}
                  <strong className="font-bold">{formatINR(subtotal)}</strong>
                </div>
              </>
            )}
          </section>

          {/* Saved for later */}
          {savedProducts.length > 0 && (
            <section className="rounded-[4px] bg-card p-5 shadow-xs">
              <h2 className="mb-3 border-b border-border pb-2 text-lg font-bold">
                Saved for later ({savedProducts.length})
              </h2>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {savedProducts.map((p) => (
                  <li key={p.id} className="flex flex-col justify-between rounded-md border border-border p-3">
                    <div>
                      <Link href={`/dp/${p.slug}`} className="relative block aspect-square rounded-sm bg-[#f7f7f7]">
                        <Image src={p.images[0]} alt={p.name} fill className="object-contain p-3 mix-blend-multiply" sizes="200px" />
                      </Link>
                      <Link href={`/dp/${p.slug}`} className="mt-2 line-clamp-2 text-sm font-medium hover:text-link-hover">
                        {p.name}
                      </Link>
                      <p className="mt-1 text-base font-bold">{formatINR(p.price)}</p>
                    </div>
                    <div className="mt-3 flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          moveSavedToCart(p.id)
                          toast.success('Moved to cart')
                        }}
                        className="h-8 rounded-full border border-border bg-secondary text-xs font-medium hover:bg-muted"
                      >
                        Move to cart
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSaved(p.id)}
                        className="text-xs text-link hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Right: Checkout Box */}
        <aside className="lg:col-span-3">
          <div className="sticky top-28 flex flex-col gap-4">
            {items.length > 0 && (
              <div className="rounded-[4px] bg-card p-5 shadow-xs">
                <div className="mb-3 flex items-start gap-2 text-xs">
                  <CheckCircle2
                    className={`mt-0.5 size-4 shrink-0 ${freeShipping ? 'text-success' : 'text-muted-foreground'}`}
                    aria-hidden
                  />
                  {freeShipping ? (
                    <p className="text-success">
                      <strong>Your order is eligible for FREE Delivery.</strong> Choose Free Delivery at checkout.
                    </p>
                  ) : (
                    <p className="text-muted-foreground">
                      Add <strong className="text-foreground">{formatINR(remainingForFree)}</strong> more for{' '}
                      <strong className="text-foreground">FREE Delivery</strong> (else {formatINR(DELIVERY_FEE)}).
                    </p>
                  )}
                </div>

                <p className="text-lg">
                  Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'}):{' '}
                  <strong className="font-bold">{formatINR(subtotal)}</strong>
                </p>

                <Link
                  href="/checkout"
                  className="mt-4 flex h-10 w-full items-center justify-center rounded-full bg-cta text-sm font-medium text-cta-foreground shadow-xs hover:bg-cta-hover"
                >
                  Proceed to Buy
                </Link>
              </div>
            )}

            <div className="rounded-[4px] bg-card p-4 shadow-xs">
              <h2 className="mb-3 text-sm font-bold">Customers also added</h2>
              <ul className="flex flex-col gap-3">
                {products.slice(0, 3).map((p) => (
                  <li key={p.id} className="flex items-center gap-3">
                    <Link href={`/dp/${p.slug}`} className="relative size-16 shrink-0 rounded-sm bg-[#f7f7f7]">
                      <Image src={p.images[0]} alt="" fill className="object-contain p-1.5 mix-blend-multiply" sizes="64px" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link href={`/dp/${p.slug}`} className="line-clamp-1 text-xs font-medium text-link hover:text-link-hover">
                        {p.name}
                      </Link>
                      <p className="text-xs font-bold text-price-red">{formatINR(p.price)}</p>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(p.id, 1)
                          toast.success('Added to cart')
                        }}
                        className="mt-1 rounded-full bg-cta px-3 py-0.5 text-[11px] font-medium text-cta-foreground hover:bg-cta-hover"
                      >
                        Add to cart
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      <div className="mt-6">
        <ProductRail title="Explore more deals" products={products.filter((p) => p.tags.includes('deal'))} variant="deal" />
      </div>
    </main>
  )
}
