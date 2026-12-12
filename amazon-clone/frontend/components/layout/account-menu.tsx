'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { toast } from 'sonner'
import { useHydrated, useShop } from '@/store/shop'

export function AccountMenu() {
  const hydrated = useHydrated()
  const user = useShop((s) => s.user)
  const logout = useShop((s) => s.logout)
  const [open, setOpen] = useState(false)
  const activeUser = hydrated ? user : null
  const firstName = activeUser?.name.split(' ')[0]

  return (
    <div
      className="relative hidden sm:block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={activeUser ? '/account' : '/login'}
        onFocus={() => setOpen(true)}
        className="flex h-[50px] flex-col justify-center rounded-xs border border-transparent px-2 leading-tight text-nav-foreground hover:border-nav-foreground"
      >
        <span className="text-[12px] leading-none text-nav-foreground/85">
          {firstName ? `Hello, ${firstName}` : 'Hello, sign in'}
        </span>
        <span className="mt-0.5 flex items-center gap-0.5 text-[14px] font-bold leading-none">
          Account & Lists
          <ChevronDown className="size-3.5 text-nav-foreground/75" aria-hidden />
        </span>
      </Link>

      {open && (
        <div className="absolute right-0 top-full z-50 w-[340px] rounded-sm border border-border bg-popover p-4 text-popover-foreground shadow-2xl">
          <div className="border-b border-border pb-3 text-center">
            {activeUser ? (
              <div className="flex items-center justify-between gap-2 text-left">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{activeUser.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{activeUser.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    setOpen(false)
                    toast.success('Signed out')
                  }}
                  className="shrink-0 rounded-full border border-border px-3 py-1 text-xs font-medium hover:bg-muted"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="mx-auto block w-48 rounded-lg bg-cta py-1.5 text-center text-sm font-medium text-cta-foreground shadow-xs hover:bg-cta-hover"
                >
                  Sign in
                </Link>
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                  New customer?{' '}
                  <Link href="/register" onClick={() => setOpen(false)} className="text-link hover:text-link-hover hover:underline">
                    Start here.
                  </Link>
                </p>
              </>
            )}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-4 text-[13px]">
            <div className="border-r border-border pr-3">
              <h3 className="mb-1.5 text-sm font-bold">Your Lists</h3>
              <ul className="flex flex-col gap-1 text-muted-foreground">
                <li>
                  <Link href="/wishlist" onClick={() => setOpen(false)} className="hover:text-link-hover hover:underline">
                    Your Wish List
                  </Link>
                </li>
                <li>
                  <Link href="/s?tag=deal" onClick={() => setOpen(false)} className="hover:text-link-hover hover:underline">
                    Discover Deals
                  </Link>
                </li>
                <li>
                  <Link href="/s?tag=bestseller" onClick={() => setOpen(false)} className="hover:text-link-hover hover:underline">
                    Best Sellers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-1.5 text-sm font-bold">Your Account</h3>
              <ul className="flex flex-col gap-1 text-muted-foreground">
                <li>
                  <Link href="/account" onClick={() => setOpen(false)} className="hover:text-link-hover hover:underline">
                    Your Account
                  </Link>
                </li>
                <li>
                  <Link href="/orders" onClick={() => setOpen(false)} className="hover:text-link-hover hover:underline">
                    Your Orders
                  </Link>
                </li>
                <li>
                  <Link href="/cart" onClick={() => setOpen(false)} className="hover:text-link-hover hover:underline">
                    Your Cart
                  </Link>
                </li>
                <li>
                  <Link href="/account#addresses" onClick={() => setOpen(false)} className="hover:text-link-hover hover:underline">
                    Your Addresses
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
