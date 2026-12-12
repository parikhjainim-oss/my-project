import Link from 'next/link'
import { Suspense } from 'react'
import { MapPin } from 'lucide-react'
import { SearchBar } from './search-bar'
import { CartLink } from './cart-link'
import { MobileMenu } from './mobile-menu'
import { DeliverTo } from './deliver-to'
import { LanguageSelector } from './language-selector'
import { AccountMenu } from './account-menu'

export function Logo({ size = 'md' }: { size?: 'md' | 'sm' }) {
  const isSmall = size === 'sm'
  return (
    <Link
      href="/"
      className="group relative flex shrink-0 flex-col items-start rounded-xs border border-transparent px-2 py-1.5 hover:border-nav-foreground"
      aria-label="Kartly.in home"
    >
      <span className="flex items-baseline gap-0.5 leading-none">
        <span className={`${isSmall ? 'text-xl' : 'text-[22px]'} font-extrabold tracking-tight text-nav-foreground`}>
          kartly
        </span>
        <span className={`${isSmall ? 'text-xs' : 'text-sm'} font-semibold text-[#ff9900]`}>.in</span>
      </span>
      <svg
        viewBox="0 0 84 12"
        className={`${isSmall ? 'w-14' : 'w-[72px]'} -mt-0.5 h-2.5`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 2.5C22 11 54 11.5 74 3.5"
          stroke="#ff9900"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M68 1.5L75.5 3.2L72 9.5"
          stroke="#ff9900"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  )
}

const secondaryLinks = [
  { label: 'Fresh', href: '/s?category=home-kitchen' },
  { label: 'MX Player', href: '/s?category=electronics&k=tv' },
  { label: 'Sell', href: '/sell' },
  { label: 'Bestsellers', href: '/s?tag=bestseller' },
  { label: "Today's Deals", href: '/s?tag=deal&sort=popularity' },
  { label: 'Mobiles', href: '/s?category=mobiles' },
  { label: 'Customer Service', href: '/customer-service' },
  { label: 'Electronics', href: '/s?category=electronics' },
  { label: 'Prime', href: '/prime' },
  { label: 'Fashion', href: '/s?category=fashion' },
  { label: 'Home & Kitchen', href: '/s?category=home-kitchen' },
  { label: 'Beauty', href: '/s?category=beauty' },
  { label: 'Books', href: '/s?category=books' },
  { label: 'New Releases', href: '/s?tag=new&sort=newest' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full max-w-full">
      <div className="bg-nav text-nav-foreground">
        <div className="mx-auto flex h-[60px] max-w-[1500px] items-center gap-1.5 px-2 md:gap-2 md:px-3">
          <MobileMenu variant="icon" />
          <Logo />
          <div className="hidden lg:block">
            <DeliverTo />
          </div>
          <div className="hidden min-w-0 flex-1 px-1 md:block">
            <Suspense fallback={<div className="h-10 rounded-[4px] bg-card" />}>
              <SearchBar />
            </Suspense>
          </div>
          <div className="ml-auto flex items-center gap-0.5 md:ml-0">
            <LanguageSelector />
            <AccountMenu />
            <Link
              href="/orders"
              className="hidden h-[50px] flex-col justify-center rounded-xs border border-transparent px-2 leading-tight hover:border-nav-foreground lg:flex"
            >
              <span className="text-[12px] leading-none text-nav-foreground/85">Returns</span>
              <span className="mt-0.5 text-[14px] font-bold leading-none">& Orders</span>
            </Link>
            <CartLink />
          </div>
        </div>
        <div className="px-2 pb-2 md:hidden">
          <Suspense fallback={<div className="h-10 rounded-[4px] bg-card" />}>
            <SearchBar />
          </Suspense>
        </div>
      </div>

      <nav aria-label="Primary shopping categories" className="bg-nav-2 text-nav-foreground">
        <div className="no-scrollbar mx-auto flex h-[39px] max-w-[1500px] items-center gap-0.5 overflow-x-auto px-2 text-[14px] md:px-3">
          <div className="flex shrink-0 items-center gap-1 pr-2 text-xs md:hidden">
            <MapPin className="size-3.5" aria-hidden />
            <DeliverTo compact />
          </div>
          <MobileMenu variant="all-bar" />
          {secondaryLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="shrink-0 whitespace-nowrap rounded-xs border border-transparent px-2.5 py-1.5 text-[13.5px] font-medium leading-none hover:border-nav-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
