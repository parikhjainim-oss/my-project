'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { CheckCircle2, Lock, MapPin, Plus, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
import { getProductById } from '@/lib/catalog'
import { DELIVERY_FEE, deliveryDate, FREE_DELIVERY_THRESHOLD, formatINR } from '@/lib/format'
import { useHydrated, useShop, type Address } from '@/store/shop'

const PAYMENT_OPTIONS = [
  { id: 'UPI (Google Pay / PhonePe / Paytm)', label: 'UPI (GPay, PhonePe, Paytm)', hint: 'Instant payment via UPI ID or QR' },
  { id: 'Credit or Debit Card', label: 'Credit or Debit Card', hint: 'Visa, Mastercard, RuPay — 10% SBI/HDFC offer' },
  { id: 'Net Banking', label: 'Net Banking', hint: 'All major Indian banks supported' },
  { id: 'Cash on Delivery', label: 'Cash on Delivery / Pay on Delivery', hint: 'Pay via Cash or UPI at your doorstep' },
]

export default function CheckoutPage() {
  const router = useRouter()
  const hydrated = useHydrated()
  const cart = useShop((s) => s.cart)
  const addresses = useShop((s) => s.addresses)
  const addAddress = useShop((s) => s.addAddress)
  const placeOrder = useShop((s) => s.placeOrder)

  const [selectedAddrIdx, setSelectedAddrIdx] = useState(0)
  const [showNewAddr, setShowNewAddr] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0].id)

  const [form, setForm] = useState<Address>({
    name: '',
    phone: '',
    pincode: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
  })

  const items = hydrated
    ? cart
        .map((c) => ({ ...c, product: getProductById(c.productId) }))
        .filter((x): x is { productId: string; qty: number; variant?: string; product: NonNullable<ReturnType<typeof getProductById>> } => Boolean(x.product))
    : []

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE
  const total = subtotal + delivery

  function handleAddAddress(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !/^[6-9][0-9]{9}$/.test(form.phone) || !/^[1-9][0-9]{5}$/.test(form.pincode) || !form.line1.trim() || !form.city.trim() || !form.state.trim()) {
      toast.error('Please fill all required address fields with a valid 10-digit mobile & 6-digit pincode')
      return
    }
    addAddress({ ...form, id: `addr-${Date.now()}` })
    setSelectedAddrIdx(0)
    setShowNewAddr(false)
    setForm({ name: '', phone: '', pincode: '', line1: '', line2: '', city: '', state: '' })
    toast.success('New delivery address added')
  }

  function handlePlaceOrder() {
    if (items.length === 0) {
      toast.error('Your cart is empty')
      return
    }
    const chosenAddress = addresses[selectedAddrIdx] ?? addresses[0]
    if (!chosenAddress) {
      toast.error('Please select or add a delivery address')
      return
    }
    const orderId = `KRT-${Math.floor(100000 + Math.random() * 900000)}`
    placeOrder({
      id: orderId,
      createdAt: new Date().toISOString(),
      items: items.map((i) => ({
        productId: i.productId,
        qty: i.qty,
        price: i.product.price,
        variant: i.variant,
      })),
      address: chosenAddress,
      paymentMethod,
      paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pay on delivery' : 'Paid',
      subtotal,
      delivery,
      total,
      status: 'Confirmed',
    })
    toast.success(`Order ${orderId} placed successfully!`)
    router.push(`/orders?placed=${orderId}`)
  }

  if (hydrated && items.length === 0) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <div className="rounded-md bg-card p-8 text-center shadow-xs">
          <h1 className="text-2xl font-bold">Your checkout is empty</h1>
          <p className="mt-2 text-sm text-muted-foreground">Add items to your cart before proceeding to checkout.</p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-full bg-cta px-6 py-2 text-sm font-medium text-cta-foreground hover:bg-cta-hover"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-[1250px] px-3 py-6 md:px-5">
      <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
        <h1 className="text-2xl font-medium text-foreground">
          Checkout ({items.reduce((s, i) => s + i.qty, 0)} items)
        </h1>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Lock className="size-4" aria-hidden /> Secure Checkout
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-8">
          {/* 1. Delivery Address */}
          <section className="rounded-[4px] bg-card p-5 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <span className="flex size-6 items-center justify-center rounded-full bg-nav-2 text-xs text-white">1</span>
                Select a delivery address
              </h2>
              <button
                type="button"
                onClick={() => setShowNewAddr((s) => !s)}
                className="flex items-center gap-1 text-xs font-medium text-link hover:text-link-hover hover:underline"
              >
                <Plus className="size-3.5" aria-hidden /> Add a new address
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              {(hydrated ? addresses : []).map((addr, idx) => (
                <label
                  key={addr.id ?? idx}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 text-sm transition-colors ${
                    selectedAddrIdx === idx ? 'border-link-hover bg-accent' : 'border-border hover:bg-secondary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddrIdx === idx}
                    onChange={() => setSelectedAddrIdx(idx)}
                    className="mt-1 size-4 accent-link-hover"
                  />
                  <div>
                    <p className="font-bold text-foreground">{addr.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {addr.line1}
                      {addr.line2 ? `, ${addr.line2}` : ''}, {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">Mobile: {addr.phone}</p>
                  </div>
                </label>
              ))}
            </div>

            {showNewAddr && (
              <form onSubmit={handleAddAddress} className="mt-4 grid grid-cols-1 gap-3 rounded-md border border-border bg-secondary/40 p-4 sm:grid-cols-2">
                <input
                  placeholder="Full name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none focus:border-link"
                />
                <input
                  placeholder="10-digit mobile number *"
                  maxLength={10}
                  inputMode="numeric"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })}
                  className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none focus:border-link"
                />
                <input
                  placeholder="6-digit Pincode *"
                  maxLength={6}
                  inputMode="numeric"
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, '') })}
                  className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none focus:border-link"
                />
                <input
                  placeholder="City / Town *"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none focus:border-link"
                />
                <input
                  placeholder="Flat, House no., Building, Apartment *"
                  value={form.line1}
                  onChange={(e) => setForm({ ...form, line1: e.target.value })}
                  className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none focus:border-link sm:col-span-2"
                />
                <input
                  placeholder="Area, Street, Sector (optional)"
                  value={form.line2}
                  onChange={(e) => setForm({ ...form, line2: e.target.value })}
                  className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none focus:border-link"
                />
                <input
                  placeholder="State *"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none focus:border-link"
                />
                <div className="flex gap-2 sm:col-span-2">
                  <button
                    type="submit"
                    className="rounded-full bg-cta px-5 py-1.5 text-xs font-medium text-cta-foreground hover:bg-cta-hover"
                  >
                    Use this address
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewAddr(false)}
                    className="rounded-full border border-border bg-card px-4 py-1.5 text-xs hover:bg-muted"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* 2. Payment Method */}
          <section className="rounded-[4px] bg-card p-5 shadow-xs">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
              <span className="flex size-6 items-center justify-center rounded-full bg-nav-2 text-xs text-white">2</span>
              Select a payment method
            </h2>
            <div className="flex flex-col gap-2.5">
              {PAYMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 text-sm transition-colors ${
                    paymentMethod === opt.id ? 'border-link-hover bg-accent' : 'border-border hover:bg-secondary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === opt.id}
                    onChange={() => setPaymentMethod(opt.id)}
                    className="mt-1 size-4 accent-link-hover"
                  />
                  <div>
                    <p className="font-bold text-foreground">{opt.label}</p>
                    <p className="text-xs text-muted-foreground">{opt.hint}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* 3. Review Items */}
          <section className="rounded-[4px] bg-card p-5 shadow-xs">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
              <span className="flex size-6 items-center justify-center rounded-full bg-nav-2 text-xs text-white">3</span>
              Review items and delivery
            </h2>
            <p className="mb-3 flex items-center gap-1.5 text-sm font-medium text-success">
              <CheckCircle2 className="size-4" aria-hidden />
              Guaranteed delivery by {deliveryDate(2)}
            </p>
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={`${item.productId}-${item.variant ?? ''}`} className="flex items-center gap-4 py-3">
                  <div className="relative size-16 shrink-0 rounded-sm bg-[#f7f7f7]">
                    <Image src={item.product.images[0]} alt="" fill className="object-contain p-1.5 mix-blend-multiply" sizes="64px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Qty: {item.qty}
                      {item.variant ? ` · ${item.variant}` : ''}
                    </p>
                    <p className="text-sm font-bold text-price-red">{formatINR(item.product.price * item.qty)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/cart" className="mt-2 inline-block text-xs text-link hover:underline">
              Edit items in Cart
            </Link>
          </section>
        </div>

        {/* Order Summary Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 rounded-[4px] bg-card p-5 shadow-xs">
            <button
              type="button"
              onClick={handlePlaceOrder}
              className="flex h-10 w-full items-center justify-center rounded-full bg-cta text-sm font-bold text-cta-foreground shadow-xs hover:bg-cta-hover"
            >
              Place your order
            </button>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              By placing your order, you agree to Kartly.in&apos;s demo privacy notice and conditions of use.
            </p>

            <hr className="my-4 border-border" />

            <h2 className="mb-2 text-base font-bold">Order Summary</h2>
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Items:</dt>
                <dd>{formatINR(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Delivery:</dt>
                <dd>{delivery === 0 ? <span className="font-medium text-success">FREE</span> : formatINR(delivery)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-lg font-bold text-price-red">
                <dt>Order Total:</dt>
                <dd>{formatINR(total)}</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-center gap-2 rounded-sm bg-secondary p-2.5 text-xs text-muted-foreground">
              <ShieldCheck className="size-4 shrink-0 text-success" aria-hidden />
              <span>100% Purchase Protection — Demo Order Simulation</span>
            </div>
            {addresses[selectedAddrIdx] && (
              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" aria-hidden />
                Delivering to {addresses[selectedAddrIdx].city} {addresses[selectedAddrIdx].pincode}
              </p>
            )}
          </div>
        </aside>
      </div>
    </main>
  )
}
