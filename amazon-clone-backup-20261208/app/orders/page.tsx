'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { CheckCircle2, Package, Search, Truck } from 'lucide-react'
import { toast } from 'sonner'
import { getProductById, products } from '@/lib/catalog'
import { formatINR } from '@/lib/format'
import { useHydrated, useShop, type Order } from '@/store/shop'
import { Modal } from '@/components/shared/modal'

function OrdersContent() {
  const params = useSearchParams()
  const placedId = params.get('placed')
  const hydrated = useHydrated()
  const orders = useShop((s) => s.orders)
  const cancelOrder = useShop((s) => s.cancelOrder)
  const addToCart = useShop((s) => s.addToCart)

  const [tab, setTab] = useState<'all' | 'active' | 'cancelled'>('all')
  const [search, setSearch] = useState('')
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null)

  const allOrders = hydrated ? orders : []
  const filtered = allOrders.filter((o) => {
    if (tab === 'active' && o.status === 'Cancelled') return false
    if (tab === 'cancelled' && o.status !== 'Cancelled') return false
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      const matchesId = o.id.toLowerCase().includes(q)
      const matchesItem = o.items.some((i) => getProductById(i.productId)?.name.toLowerCase().includes(q))
      if (!matchesId && !matchesItem) return false
    }
    return true
  })

  return (
    <main className="mx-auto max-w-[1100px] px-3 py-6 md:px-5">
      {placedId && (
        <div className="mb-5 flex items-center gap-3 rounded-md border border-success/40 bg-[#e7f4e4] p-4 text-sm text-[#005500]">
          <CheckCircle2 className="size-6 shrink-0 text-success" aria-hidden />
          <div>
            <p className="font-bold">Order placed, thank you!</p>
            <p className="text-xs">
              Confirmation for order <strong>{placedId}</strong> has been saved to your order history.
            </p>
          </div>
        </div>
      )}

      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-medium text-foreground">Your Orders</h1>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search all orders"
              className="h-9 rounded-sm border border-input bg-card pl-8 pr-3 text-sm outline-none focus:border-link"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-5 flex gap-6 border-b border-border text-sm">
        {(
          [
            ['all', `Orders (${allOrders.length})`],
            ['active', 'Not Yet Shipped / Active'],
            ['cancelled', 'Cancelled Orders'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`border-b-2 pb-2 font-medium transition-colors ${
              tab === key ? 'border-link-hover font-bold text-foreground' : 'border-transparent text-link hover:text-link-hover'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[4px] bg-card p-10 text-center shadow-xs">
          <Package className="mx-auto size-12 text-muted-foreground" aria-hidden />
          <h2 className="mt-3 text-lg font-bold">No orders found</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {allOrders.length === 0
              ? 'You have not placed any orders yet. Explore Today’s Deals to start shopping.'
              : 'Try clearing your search or switching order filter tabs.'}
          </p>
          <Link
            href="/s?tag=deal"
            className="mt-4 inline-block rounded-full bg-cta px-6 py-2 text-sm font-medium text-cta-foreground hover:bg-cta-hover"
          >
            Shop Today&apos;s Deals
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-5">
          {filtered.map((order) => (
            <li key={order.id} className="overflow-hidden rounded-lg border border-border bg-card shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-secondary px-5 py-3 text-xs text-muted-foreground">
                <div className="flex flex-wrap gap-6">
                  <div>
                    <span className="block uppercase">Order Placed</span>
                    <span className="font-medium text-foreground">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <div>
                    <span className="block uppercase">Total</span>
                    <span className="font-medium text-foreground">{formatINR(order.total)}</span>
                  </div>
                  <div>
                    <span className="block uppercase">Ship To</span>
                    <span className="font-medium text-link">{order.address.name}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block uppercase">Order # {order.id}</span>
                  <span
                    className={`font-bold ${
                      order.status === 'Cancelled' ? 'text-deal' : 'text-success'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="divide-y divide-border p-5">
                {order.items.map((item, idx) => {
                  const p = getProductById(item.productId) ?? products[0]
                  return (
                    <div key={`${item.productId}-${idx}`} className="flex flex-col gap-4 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center">
                      <Link href={`/dp/${p.slug}`} className="relative size-20 shrink-0 rounded-sm bg-[#f7f7f7]">
                        <Image src={p.images[0]} alt="" fill className="object-contain p-2 mix-blend-multiply" sizes="80px" />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link href={`/dp/${p.slug}`} className="line-clamp-2 text-sm font-medium text-link hover:text-link-hover hover:underline">
                          {p.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Qty: {item.qty}
                          {item.variant ? ` · ${item.variant}` : ''} · {formatINR(item.price)}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(p.id, 1, item.variant)
                              toast.success('Added back to cart')
                            }}
                            className="rounded-full bg-cta px-4 py-1 text-xs font-medium text-cta-foreground hover:bg-cta-hover"
                          >
                            Buy it again
                          </button>
                          <Link
                            href={`/dp/${p.slug}`}
                            className="rounded-full border border-border bg-card px-4 py-1 text-xs hover:bg-secondary"
                          >
                            View your item
                          </Link>
                        </div>
                      </div>
                    </div>
                  )
                })}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 text-xs">
                  <span className="text-muted-foreground">
                    Payment: <strong>{order.paymentMethod}</strong> ({order.paymentStatus})
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setTrackingOrder(order)}
                      className="flex items-center gap-1 rounded-full border border-border bg-card px-3.5 py-1.5 font-medium hover:bg-secondary"
                    >
                      <Truck className="size-3.5" aria-hidden /> Track package
                    </button>
                    {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
                      <button
                        type="button"
                        onClick={() => {
                          cancelOrder(order.id)
                          toast.success(`Order ${order.id} cancelled`)
                        }}
                        className="rounded-full border border-border bg-card px-3.5 py-1.5 font-medium text-deal hover:bg-secondary"
                      >
                        Cancel order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal open={!!trackingOrder} onClose={() => setTrackingOrder(null)} title={`Track Order ${trackingOrder?.id ?? ''}`}>
        {trackingOrder && (
          <div className="space-y-4 text-sm">
            <p className="text-xs text-muted-foreground">
              Delivering to <strong>{trackingOrder.address.name}</strong>, {trackingOrder.address.city} - {trackingOrder.address.pincode}
            </p>
            {trackingOrder.status === 'Cancelled' ? (
              <p className="rounded-md bg-deal/10 p-3 text-xs font-semibold text-deal">
                This order was cancelled. Any prepaid amount will be refunded within 3–5 business days.
              </p>
            ) : (
              <ol className="space-y-3 border-l-2 border-success pl-4 text-xs">
                {['Confirmed', 'Processing', 'Shipped', 'Out for delivery', 'Delivered'].map((step, i) => (
                  <li key={step} className="relative">
                    <span
                      className={`absolute -left-[21px] top-0.5 size-2.5 rounded-full ${
                        i === 0 ? 'bg-success ring-4 ring-success/20' : 'bg-border'
                      }`}
                    />
                    <p className={i === 0 ? 'font-bold text-success' : 'text-muted-foreground'}>{step}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}
      </Modal>
    </main>
  )
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1100px] p-8 text-sm">Loading orders...</div>}>
      <OrdersContent />
    </Suspense>
  )
}
