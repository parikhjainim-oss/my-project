'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ChevronRight, Heart, HelpCircle, Menu, Package, ShoppingCart, Sparkles, Tag, User, X } from 'lucide-react'
import { toast } from 'sonner'
import { categories } from '@/lib/catalog'
import { useHydrated, useShop } from '@/store/shop'

export function MobileMenu({ variant = 'icon' }: { variant?: 'icon' | 'all-bar' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()
  const hydrated = useHydrated()
  const user = useShop((s) => s.user)
  const logout = useShop((s) => s.logout)
  const activeUser = hydrated ? user : null

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <>
      {variant === 'all-bar' ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="hidden shrink-0 items-center gap-1 rounded-xs border border-transparent px-2 py-1 text-[14px] font-bold hover:border-nav-foreground md:flex"
          aria-label="Open All Categories Menu"
        >
          <Menu className="size-[18px]" aria-hidden />
          All
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xs border border-transparent p-1.5 hover:border-nav-foreground md:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-6" />
        </button>
      )}

      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === ref.current) setOpen(false)
        }}
        className="m-0 h-dvh max-h-dvh w-[min(85vw,22.5rem)] max-w-none bg-card p-0 text-card-foreground backdrop:bg-black/65 open:animate-in open:slide-in-from-left"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-nav-2 px-5 py-3.5 text-nav-foreground">
          <Link
            href={activeUser ? '/account' : '/login'}
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 text-lg font-bold"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-nav-foreground text-nav-2">
              <User className="size-4" aria-hidden />
            </span>
            Hello, {activeUser ? activeUser.name.split(' ')[0] : 'sign in'}
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="rounded-sm p-1 hover:bg-white/10"
          >
            <X className="size-6" />
          </button>
        </div>

        <nav aria-label="Main menu" className="flex flex-col pb-6">
          <p className="px-6 pb-1 pt-4 text-base font-bold text-foreground">Trending</p>
          {[
            { href: '/s?tag=bestseller', label: 'Best Sellers' },
            { href: '/s?tag=new&sort=newest', label: 'New Releases' },
            { href: '/s?tag=deal&sort=popularity', label: "Today's Deals" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between px-6 py-2.5 text-sm text-foreground hover:bg-secondary"
            >
              {item.label}
            </Link>
          ))}

          <hr className="my-2 border-border" />

          <p className="px-6 pb-1 pt-2 text-base font-bold text-foreground">Shop by Category</p>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/s?category=${c.slug}`}
              className="flex items-center justify-between px-6 py-2.5 text-sm text-foreground hover:bg-secondary"
            >
              {c.name}
              <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
            </Link>
          ))}
          <Link
            href="/s"
            className="flex items-center justify-between px-6 py-2.5 text-sm font-medium text-link hover:bg-secondary"
          >
            See all products
            <ChevronRight className="size-4" aria-hidden />
          </Link>

          <hr className="my-2 border-border" />

          <p className="px-6 pb-1 pt-2 text-base font-bold text-foreground">Programs & Features</p>
          {[
            { href: '/s?category=home-kitchen&tag=deal', label: 'Kartly Fresh & Kitchen', icon: Sparkles },
            { href: '/prime', label: 'Kartly Prime', icon: Tag },
            { href: '/sell', label: 'Sell on Kartly', icon: Tag },
          ].map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-6 py-2.5 text-sm text-foreground hover:bg-secondary"
            >
              <Icon className="size-4 text-muted-foreground" aria-hidden />
              {label}
            </Link>
          ))}

          <hr className="my-2 border-border" />

          <p className="px-6 pb-1 pt-2 text-base font-bold text-foreground">Help & Settings</p>
          {[
            { href: '/account', label: 'Your Account', icon: User },
            { href: '/orders', label: 'Your Orders', icon: Package },
            { href: '/wishlist', label: 'Your Wish List', icon: Heart },
            { href: '/cart', label: 'Your Cart', icon: ShoppingCart },
            { href: '/customer-service', label: 'Customer Service', icon: HelpCircle },
          ].map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-6 py-2.5 text-sm text-foreground hover:bg-secondary"
            >
              <Icon className="size-4 text-muted-foreground" aria-hidden />
              {label}
            </Link>
          ))}

          {activeUser ? (
            <button
              type="button"
              onClick={() => {
                logout()
                setOpen(false)
                toast.success('Signed out')
              }}
              className="mt-1 px-6 py-2.5 text-left text-sm font-medium text-link hover:bg-secondary"
            >
              Sign Out
            </button>
          ) : (
            <Link
              href="/login"
              className="mt-1 px-6 py-2.5 text-sm font-medium text-link hover:bg-secondary"
            >
              Sign in
            </Link>
          )}
        </nav>
      </dialog>
    </>
  )
}
