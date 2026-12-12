'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useSyncExternalStore } from 'react'
import type { Review } from '@/lib/catalog'

export type CartItem = { productId: string; qty: number; variant?: string }

export type Address = {
  id?: string
  name: string
  phone: string
  pincode: string
  line1: string
  line2: string
  city: string
  state: string
}

export type UserProfile = {
  name: string
  email: string
  phone?: string
}

export type LanguageCode = 'EN' | 'HI' | 'TA' | 'TE' | 'KN' | 'ML' | 'BN' | 'MR'

export type OrderStatus = 'Confirmed' | 'Processing' | 'Shipped' | 'Out for delivery' | 'Delivered' | 'Cancelled'

export type Order = {
  id: string
  createdAt: string
  items: { productId: string; qty: number; price: number; variant?: string }[]
  address: Address
  paymentMethod: string
  paymentStatus: 'Paid' | 'Pay on delivery'
  subtotal: number
  delivery: number
  total: number
  status: OrderStatus
}

type ShopState = {
  user: UserProfile | null
  language: LanguageCode
  cart: CartItem[]
  saved: string[]
  wishlist: string[]
  recentlyViewed: string[]
  recentSearches: string[]
  orders: Order[]
  addresses: Address[]
  pincode: string
  customReviews: Record<string, Review[]>
  login: (user: UserProfile) => void
  logout: () => void
  setLanguage: (lang: LanguageCode) => void
  addToCart: (productId: string, qty?: number, variant?: string) => void
  setQty: (productId: string, qty: number) => void
  removeFromCart: (productId: string) => void
  saveForLater: (productId: string) => void
  moveSavedToCart: (productId: string) => void
  removeSaved: (productId: string) => void
  clearCart: () => void
  toggleWishlist: (productId: string) => void
  moveWishlistToCart: (productId: string) => void
  addRecentlyViewed: (productId: string) => void
  addRecentSearch: (term: string) => void
  clearRecentSearches: () => void
  placeOrder: (order: Order) => void
  cancelOrder: (id: string) => void
  addAddress: (address: Address) => void
  removeAddress: (index: number) => void
  setAddresses: (addresses: Address[]) => void
  setPincode: (pincode: string) => void
  addReview: (productId: string, review: Review) => void
}

export const useShop = create<ShopState>()(
  persist(
    (set) => ({
      user: null,
      language: 'EN',
      cart: [],
      saved: [],
      wishlist: [],
      recentlyViewed: [],
      recentSearches: [],
      orders: [],
      addresses: [],
      pincode: '',
      customReviews: {},
      login: (user) => set({ user }),
      logout: () => set({ user: null, addresses: [] }),
      setLanguage: (language) => set({ language }),
      addToCart: (productId, qty = 1, variant) =>
        set((s) => {
          const existing = s.cart.find((i) => i.productId === productId && (i.variant ?? '') === (variant ?? ''))
          if (existing) {
            return {
              cart: s.cart.map((i) =>
                i.productId === productId && (i.variant ?? '') === (variant ?? '')
                  ? { ...i, qty: Math.min(10, i.qty + qty) }
                  : i,
              ),
            }
          }
          return { cart: [...s.cart, { productId, qty: Math.min(10, qty), variant }] }
        }),
      setQty: (productId, qty) =>
        set((s) => ({
          cart:
            qty <= 0
              ? s.cart.filter((i) => i.productId !== productId)
              : s.cart.map((i) => (i.productId === productId ? { ...i, qty: Math.min(10, qty) } : i)),
        })),
      removeFromCart: (productId) => set((s) => ({ cart: s.cart.filter((i) => i.productId !== productId) })),
      saveForLater: (productId) =>
        set((s) => ({
          cart: s.cart.filter((i) => i.productId !== productId),
          saved: s.saved.includes(productId) ? s.saved : [productId, ...s.saved],
        })),
      moveSavedToCart: (productId) =>
        set((s) => ({
          saved: s.saved.filter((id) => id !== productId),
          cart: s.cart.some((i) => i.productId === productId) ? s.cart : [...s.cart, { productId, qty: 1 }],
        })),
      removeSaved: (productId) => set((s) => ({ saved: s.saved.filter((id) => id !== productId) })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (productId) =>
        set((s) => ({
          wishlist: s.wishlist.includes(productId)
            ? s.wishlist.filter((id) => id !== productId)
            : [productId, ...s.wishlist],
        })),
      moveWishlistToCart: (productId) =>
        set((s) => ({
          wishlist: s.wishlist.filter((id) => id !== productId),
          cart: s.cart.some((i) => i.productId === productId) ? s.cart : [...s.cart, { productId, qty: 1 }],
        })),
      addRecentlyViewed: (productId) =>
        set((s) => ({ recentlyViewed: [productId, ...s.recentlyViewed.filter((id) => id !== productId)].slice(0, 12) })),
      addRecentSearch: (term) =>
        set((s) => {
          const t = term.trim()
          if (!t) return s
          return { recentSearches: [t, ...s.recentSearches.filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 6) }
        }),
      clearRecentSearches: () => set({ recentSearches: [] }),
      placeOrder: (order) => set((s) => ({ orders: [order, ...s.orders], cart: [] })),
      cancelOrder: (id) =>
        set((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, status: 'Cancelled' } : o)) })),
      addAddress: (address) => set((s) => ({ addresses: [address, ...s.addresses] })),
      removeAddress: (index) => set((s) => ({ addresses: s.addresses.filter((_, i) => i !== index) })),
      setAddresses: (addresses) => set({ addresses }),
      setPincode: (pincode) => set({ pincode }),
      addReview: (productId, review) =>
        set((s) => ({
          customReviews: {
            ...s.customReviews,
            [productId]: [review, ...(s.customReviews[productId] ?? [])],
          },
        })),
    }),
    { name: 'kartly-shop' },
  ),
)

const subscribe = () => () => {}

export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}

export function useCartCount() {
  const hydrated = useHydrated()
  const count = useShop((s) => s.cart.reduce((n, i) => n + i.qty, 0))
  return hydrated ? count : 0
}
