'use client'

import Link from 'next/link'
import { Globe } from 'lucide-react'
import { BackToTop } from './back-to-top'
import { IndiaFlag } from './language-selector'
import { useHydrated, useShop } from '@/store/shop'

const columns = [
  {
    title: 'Get to Know Us',
    links: [
      ['About Kartly', '/customer-service'],
      ['Careers', '/customer-service'],
      ['Press Releases', '/customer-service'],
      ['Kartly Science', '/s?category=electronics'],
    ],
  },
  {
    title: 'Connect with Us',
    links: [
      ['Facebook', '/customer-service'],
      ['Twitter', '/customer-service'],
      ['Instagram', '/customer-service'],
    ],
  },
  {
    title: 'Make Money with Us',
    links: [
      ['Sell on Kartly', '/sell'],
      ['Sell under Kartly Accelerator', '/sell'],
      ['Protect and Build Your Brand', '/sell'],
      ['Kartly Global Selling', '/sell'],
      ['Supply to Kartly', '/sell'],
      ['Become an Affiliate', '/sell'],
      ['Fulfilment by Kartly', '/sell'],
      ['Advertise Your Products', '/sell'],
      ['Kartly Pay on Merchants', '/sell'],
    ],
  },
  {
    title: 'Let Us Help You',
    links: [
      ['Your Account', '/account'],
      ['Returns Centre', '/orders'],
      ['Recalls and Product Safety Alerts', '/customer-service'],
      ['100% Purchase Protection', '/customer-service'],
      ['Kartly Prime', '/prime'],
      ['Help', '/customer-service'],
    ],
  },
]

const bottomServices = [
  { name: 'Kartly Books', desc: 'Books, art & collectibles', href: '/s?category=books' },
  { name: 'Kartly Tech', desc: 'Laptops & Work Gear', href: '/s?category=electronics' },
  { name: 'Kartly Audio', desc: 'Headphones & Earbuds', href: '/s?category=electronics&k=audio' },
  { name: 'Kartly Fashion', desc: 'Apparel & Ethnic Wear', href: '/s?category=fashion' },
  { name: 'Kartly Mobiles', desc: '5G Smartphones & Deals', href: '/s?category=mobiles' },
  { name: 'Kartly Business', desc: 'Everything For Your Business', href: '/sell' },
  { name: 'Kartly Prime', desc: 'Fast & Free Delivery', href: '/prime' },
  { name: 'Kartly Beauty', desc: 'Skincare & Personal Care', href: '/s?category=beauty' },
]

export function SiteFooter() {
  const hydrated = useHydrated()
  const user = useShop((s) => s.user)
  const language = useShop((s) => s.language)
  const activeUser = hydrated ? user : null

  return (
    <footer className="mt-8 text-nav-foreground">
      {!activeUser && (
        <div className="border-t border-border bg-card py-7 text-center text-foreground">
          <div className="mx-auto max-w-[1500px] border-y border-border/60 px-4 py-5">
            <h2 className="text-lg font-bold">See personalized recommendations</h2>
            <Link
              href="/login"
              className="mx-auto mt-2.5 inline-block w-56 rounded-full bg-cta py-1.5 text-center text-[13px] font-medium text-cta-foreground shadow-xs hover:bg-cta-hover"
            >
              Sign in
            </Link>
            <p className="mt-2 text-xs text-muted-foreground">
              New customer?{' '}
              <Link href="/register" className="text-link hover:text-link-hover hover:underline">
                Start here.
              </Link>
            </p>
          </div>
        </div>
      )}

      <BackToTop />

      <div className="bg-nav-2">
        <div className="mx-auto grid max-w-[1000px] grid-cols-2 gap-8 px-6 py-11 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-3 text-[15px] font-bold text-nav-foreground">{col.title}</h2>
              <ul className="flex flex-col gap-2">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-[13.5px] text-[#dddddd] hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#3a4553]">
          <div className="mx-auto flex max-w-[1000px] flex-wrap items-center justify-center gap-6 px-6 py-6">
            <Link href="/" className="flex flex-col items-start">
              <span className="flex items-baseline gap-0.5 leading-none">
                <span className="text-xl font-extrabold tracking-tight text-nav-foreground">kartly</span>
                <span className="text-xs font-semibold text-[#ff9900]">.in</span>
              </span>
              <svg viewBox="0 0 84 12" className="-mt-0.5 h-2 w-14" fill="none" aria-hidden="true">
                <path d="M4 2.5C22 11 54 11.5 74 3.5" stroke="#ff9900" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M68 1.5L75.5 3.2L72 9.5" stroke="#ff9900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <div className="flex items-center gap-2">
              <span className="flex items-center gap-2 rounded-xs border border-[#848688] px-3 py-1.5 text-xs text-[#cccccc]">
                <Globe className="size-3.5" aria-hidden />
                {hydrated ? language === 'EN' ? 'English' : language : 'English'}
              </span>
              <span className="flex items-center gap-2 rounded-xs border border-[#848688] px-3 py-1.5 text-xs text-[#cccccc]">
                <IndiaFlag className="h-3 w-4" />
                India
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-nav-dark">
        <div className="mx-auto max-w-[1000px] px-6 py-7">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
            {bottomServices.map((s) => (
              <li key={s.name}>
                <Link href={s.href} className="group block text-xs leading-snug">
                  <span className="block font-medium text-[#dddddd] group-hover:underline">{s.name}</span>
                  <span className="block text-[#999999] group-hover:underline">{s.desc}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col items-center gap-1.5 text-center text-xs text-[#dddddd]">
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/customer-service" className="hover:underline">
                Conditions of Use & Sale
              </Link>
              <Link href="/customer-service" className="hover:underline">
                Privacy Notice
              </Link>
              <Link href="/customer-service" className="hover:underline">
                Interest-Based Ads
              </Link>
            </div>
            <p className="text-[#999999]">
              © 2026 Kartly.in — Educational Amazon India-inspired demo storefront. Not affiliated with Amazon.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
