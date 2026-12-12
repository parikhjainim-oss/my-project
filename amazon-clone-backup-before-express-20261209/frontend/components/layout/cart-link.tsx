'use client'

import Link from 'next/link'
import { useCartCount } from '@/store/shop'

export function CartLink() {
  const count = useCartCount()
  return (
    <Link
      href="/cart"
      className="flex h-[50px] shrink-0 items-end gap-1 rounded-xs border border-transparent px-2 py-1.5 text-nav-foreground hover:border-nav-foreground"
      aria-label={`Cart, ${count} items`}
    >
      <span className="relative flex h-[32px] w-[38px] items-end justify-center">
        <svg viewBox="0 0 38 30" className="h-[28px] w-[38px]" fill="none" aria-hidden="true">
          <path
            d="M2 4h5.2l3.8 15.5h18.5l4-10.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="25" r="2.6" fill="currentColor" />
          <circle cx="27.5" cy="25" r="2.6" fill="currentColor" />
        </svg>
        <span className="absolute -top-0.5 left-[21px] -translate-x-1/2 text-[15px] font-extrabold leading-none text-[#f08804]">
          {count}
        </span>
      </span>
      <span className="hidden text-[14px] font-bold leading-none sm:block">Cart</span>
    </Link>
  )
}
