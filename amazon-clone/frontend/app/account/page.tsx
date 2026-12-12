'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Heart, HelpCircle, LogOut, MapPin, Package, Shield, ShoppingCart, Sparkles, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { useHydrated, useShop, type Address } from '@/store/shop'

export default function AccountPage() {
  const hydrated = useHydrated()
  const user = useShop((s) => s.user)
  const logout = useShop((s) => s.logout)
  const orders = useShop((s) => s.orders)
  const wishlist = useShop((s) => s.wishlist)
  const addresses = useShop((s) => s.addresses)
  const addAddress = useShop((s) => s.addAddress)
  const removeAddress = useShop((s) => s.removeAddress)
  const setPincode = useShop((s) => s.setPincode)

  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<Address>({
    name: '',
    phone: '',
    pincode: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
  })

  const activeUser = hydrated ? user : null

  async function handleSaveAddress(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !/^[1-9][0-9]{5}$/.test(form.pincode) || !form.line1.trim() || !form.city.trim()) {
      toast.error('Please enter name, valid 6-digit pincode, street address, and city')
      return
    }
    if (!activeUser) {
      toast.error('Sign in to save your address to your account.')
      return
    }
    try {
      const response = await fetch('/api/users/me/addresses', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Could not save this address.')
      addAddress(result.address)
      setForm({ name: '', phone: '', pincode: '', line1: '', line2: '', city: '', state: '' })
      setShowForm(false)
      toast.success('Address saved to your account')
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Could not save this address.') }
  }

  async function handleRemoveAddress(address: Address, index: number) {
    if (!activeUser || !address.id) { removeAddress(index); return }
    try {
      const response = await fetch(`/api/users/me/addresses/${encodeURIComponent(address.id)}`, { method: 'DELETE' })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Could not remove this address.')
      useShop.getState().setAddresses(result.addresses)
      toast.success('Address removed')
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Could not remove this address.') }
  }

  const tiles = [
    {
      title: 'Your Orders',
      desc: `Track, return, or buy things again (${hydrated ? orders.length : 0})`,
      href: '/orders',
      icon: Package,
    },
    {
      title: 'Your Wish List',
      desc: `View and move saved items to cart (${hydrated ? wishlist.length : 0})`,
      href: '/wishlist',
      icon: Heart,
    },
    {
      title: 'Your Cart',
      desc: 'Review items and proceed to checkout',
      href: '/cart',
      icon: ShoppingCart,
    },
    {
      title: 'Kartly Prime',
      desc: 'Explore fast free delivery & exclusive deals',
      href: '/prime',
      icon: Sparkles,
    },
    {
      title: 'Login & Security',
      desc: activeUser ? `Signed in as ${activeUser.email}` : 'Sign in or create a Kartly account',
      href: '/login',
      icon: Shield,
    },
    {
      title: 'Customer Service',
      desc: 'Help with orders, returns, and deliveries',
      href: '/customer-service',
      icon: HelpCircle,
    },
  ]

  return (
    <main className="mx-auto max-w-[1050px] px-3 py-6 md:px-5">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium text-foreground">Your Account</h1>
          <p className="text-sm text-muted-foreground">
            {activeUser ? `Signed in as ${activeUser.name} (${activeUser.email})` : 'Browse as guest or sign in for personalised orders'}
          </p>
        </div>
        {activeUser ? (
          <button
            type="button"
            onClick={async () => {
              try {
                const response = await fetch('/api/auth/logout', { method: 'POST' })
                if (!response.ok) throw new Error('Sign out failed')
                logout()
                toast.success('Signed out')
              } catch {
                toast.error('Could not sign out. Please try again.')
              }
            }}
            className="flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium hover:bg-secondary"
          >
            <LogOut className="size-4" aria-hidden /> Sign out
          </button>
        ) : (
          <Link
            href="/login"
            className="rounded-full bg-cta px-6 py-2 text-sm font-medium text-cta-foreground hover:bg-cta-hover"
          >
            Sign in
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map(({ title, desc, href, icon: Icon }) => (
          <Link
            key={title}
            href={href}
            className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 shadow-xs transition-colors hover:bg-secondary/50"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-[#e47911]">
              <Icon className="size-6" aria-hidden />
            </div>
            <div>
              <h2 className="text-base font-medium text-foreground">{title}</h2>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Addresses */}
      <section id="addresses" className="mt-8 rounded-lg border border-border bg-card p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <MapPin className="size-5 text-[#e47911]" aria-hidden />
            Your Saved Addresses
          </h2>
          <button
            type="button"
            onClick={() => setShowForm((s) => !s)}
            className="rounded-full bg-cta px-4 py-1.5 text-xs font-medium text-cta-foreground hover:bg-cta-hover"
          >
            Add Address
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSaveAddress} className="mb-5 grid grid-cols-1 gap-3 rounded-md border border-border bg-secondary/40 p-4 sm:grid-cols-2">
            <input
              placeholder="Full name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none"
            />
            <input
              placeholder="Mobile number"
              maxLength={10}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })}
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none"
            />
            <input
              placeholder="Pincode *"
              maxLength={6}
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, '') })}
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none"
            />
            <input
              placeholder="City *"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none"
            />
            <input
              placeholder="House / Street Address *"
              value={form.line1}
              onChange={(e) => setForm({ ...form, line1: e.target.value })}
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none sm:col-span-2"
            />
            <input
              placeholder="State"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm outline-none"
            />
            <button type="submit" className="h-9 rounded-full bg-cta px-5 text-xs font-medium text-cta-foreground hover:bg-cta-hover">
              Save Address
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(hydrated ? addresses : []).map((a, idx) => (
            <div key={a.id ?? idx} className="flex flex-col justify-between rounded-md border border-border p-4 text-sm">
              <div>
                <p className="font-bold">{a.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {a.line1}
                  {a.line2 ? `, ${a.line2}` : ''}
                </p>
                <p className="text-xs text-muted-foreground">
                  {a.city}, {a.state} - {a.pincode}
                </p>
                {a.phone && <p className="mt-1 text-xs text-muted-foreground">Phone: {a.phone}</p>}
              </div>
              <div className="mt-3 flex items-center gap-3 border-t border-border pt-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setPincode(a.pincode)
                    toast.success(`Default delivery pincode set to ${a.pincode}`)
                  }}
                  className="text-link hover:underline"
                >
                  Deliver here
                </button>
                {addresses.length > 1 && (
                  <button
                    type="button"
                    onClick={() => void handleRemoveAddress(a, idx)}
                    className="flex items-center gap-1 text-deal hover:underline"
                  >
                    <Trash2 className="size-3" aria-hidden /> Remove
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
