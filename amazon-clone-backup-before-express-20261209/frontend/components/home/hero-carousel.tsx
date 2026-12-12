'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    image: '/banners/hero-electronics.png',
    eyebrow: 'Great Summer Sale | Live Now',
    title: 'Up to 60% off on headphones, smartwatches & laptops',
    subtitle: 'Extra 10% instant discount on SBI & HDFC Credit Cards*',
    cta: 'Shop electronics',
    href: '/s?category=electronics',
    accentBg: 'from-[#0f2933]/90 via-[#153c4a]/55 to-transparent',
  },
  {
    image: '/banners/hero-fashion.png',
    eyebrow: 'Wardrobe Refresh Sale',
    title: 'Kurtas, sarees & sneakers starting at ₹549',
    subtitle: 'Free delivery on your first fashion order + easy 10-day returns',
    cta: 'Explore fashion',
    href: '/s?category=fashion',
    accentBg: 'from-[#2e1424]/85 via-[#4b1e38]/45 to-transparent',
  },
  {
    image: '/banners/hero-home.png',
    eyebrow: 'Home & Kitchen Days',
    title: 'Upgrade your kitchen. Min. 40% off appliances',
    subtitle: 'Air fryers, mixer grinders & tri-ply cookware from top brands',
    cta: 'Shop kitchen',
    href: '/s?category=home-kitchen',
    accentBg: 'from-[#1f2421]/85 via-[#2c332f]/45 to-transparent',
  },
  {
    image: '/banners/hero-electronics.png',
    spotlight: '/products/phone-pixelon.png',
    eyebrow: '5G Smartphone Mania',
    title: 'Flagship cameras & 5G phones starting ₹12,999',
    subtitle: 'No Cost EMI up to 12 months + instant exchange bonus',
    cta: 'Shop mobiles',
    href: '/s?category=mobiles',
    accentBg: 'from-[#131921]/92 via-[#1f2c40]/70 to-[#232f3e]/35',
  },
  {
    image: '/banners/hero-home.png',
    spotlight: '/products/serum.png',
    eyebrow: 'Beauty & Books Edit',
    title: 'Bestselling skincare & top reads under ₹599',
    subtitle: 'Dermatologically tested serums, lipsticks & new fiction releases',
    cta: 'Shop beauty & books',
    href: '/s?category=beauty',
    accentBg: 'from-[#2d1e12]/88 via-[#4a3019]/55 to-transparent',
  },
]

export function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [])

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [paused])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured promotions"
      className="relative overflow-hidden bg-nav"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative h-[300px] w-full sm:h-[360px] md:h-[420px] lg:h-[470px]">
        {slides.map((s, i) => (
          <div
            key={`${s.eyebrow}-${i}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <Image
              src={s.image || '/placeholder.svg'}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${s.accentBg}`} />

            {s.spotlight && (
              <div className="pointer-events-none absolute right-14 top-6 hidden h-60 w-60 items-center justify-center rounded-2xl bg-white/90 p-5 shadow-2xl md:flex lg:right-24 lg:top-8 lg:h-72 lg:w-72">
                <Image src={s.spotlight} alt="" fill className="object-contain p-5" sizes="288px" />
              </div>
            )}

            <div className="relative z-10 flex h-full max-w-2xl flex-col justify-start px-6 pt-6 text-nav-foreground sm:px-14 sm:pt-10 lg:px-16 lg:pt-12">
              <span className="inline-flex w-fit items-center rounded-sm bg-[#ff9900] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nav sm:text-xs">
                {s.eyebrow}
              </span>
              <h2 className="mt-2.5 text-balance text-2xl font-extrabold leading-[1.15] drop-shadow-sm sm:text-3xl lg:text-[40px]">
                {s.title}
              </h2>
              <p className="mt-2 max-w-lg text-xs text-white/90 sm:text-sm lg:text-base">{s.subtitle}</p>
              <div className="mt-4 flex items-center gap-3">
                <Link
                  href={s.href}
                  tabIndex={i === index ? 0 : -1}
                  className="inline-flex items-center rounded-full bg-cta px-5 py-2 text-xs font-bold text-cta-foreground shadow-sm transition-colors hover:bg-cta-hover sm:text-sm"
                >
                  {s.cta}
                </Link>
                <Link
                  href="/s?tag=deal"
                  tabIndex={i === index ? 0 : -1}
                  className="hidden rounded-full border border-white/50 bg-black/25 px-4 py-2 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:bg-black/45 sm:inline-flex sm:text-sm"
                >
                  View all deals
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className="absolute left-1 top-0 z-20 hidden h-[60%] w-12 items-center justify-center rounded-sm text-white drop-shadow hover:ring-2 hover:ring-inset hover:ring-white sm:flex"
      >
        <ChevronLeft className="size-10" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className="absolute right-1 top-0 z-20 hidden h-[60%] w-12 items-center justify-center rounded-sm text-white drop-shadow hover:ring-2 hover:ring-inset hover:ring-white sm:flex"
      >
        <ChevronRight className="size-10" strokeWidth={1.75} />
      </button>

      <div className="absolute bottom-14 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-20 lg:bottom-32">
        {slides.map((s, i) => (
          <button
            key={`${s.eyebrow}-dot-${i}`}
            type="button"
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-6 bg-white shadow' : 'w-2 bg-white/55 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/70 to-transparent" />
    </section>
  )
}
