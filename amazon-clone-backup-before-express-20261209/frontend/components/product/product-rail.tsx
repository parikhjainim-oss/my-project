'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Product } from '@/lib/catalog'
import { discountPercent } from '@/lib/catalog'
import { formatINR } from '@/lib/format'
import { Rating } from './rating'

export function ProductRail({
  title,
  products,
  href,
  linkLabel = 'See all deals',
  variant = 'default',
}: {
  title: string
  products: Product[]
  href?: string
  linkLabel?: string
  variant?: 'default' | 'deal'
}) {
  const ref = useRef<HTMLUListElement>(null)
  if (!products.length) return null

  function scroll(dir: 1 | -1) {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.82, behavior: 'smooth' })
  }

  return (
    <section className="min-w-0 w-full overflow-hidden rounded-[4px] bg-card p-4 shadow-xs md:p-5" aria-label={title}>
      <div className="mb-3 flex flex-wrap items-baseline gap-4">
        <h2 className="text-[19px] font-bold text-foreground md:text-[21px]">{title}</h2>
        {href && (
          <Link href={href} className="text-[13.5px] font-medium text-link hover:text-link-hover hover:underline">
            {linkLabel}
          </Link>
        )}
      </div>

      <div className="group/rail relative">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
          className="absolute left-0 top-1/2 z-10 hidden h-24 w-11 -translate-y-1/2 items-center justify-center rounded-r-sm bg-white/95 text-foreground shadow-md ring-1 ring-border transition-opacity hover:bg-white md:flex md:opacity-85 md:group-hover/rail:opacity-100"
        >
          <ChevronLeft className="size-7" />
        </button>

        <ul ref={ref} className="no-scrollbar flex snap-x gap-3 overflow-x-auto scroll-smooth pb-1 md:gap-4">
          {products.map((p) => {
            const off = discountPercent(p)
            return (
              <li key={p.id} className="w-40 shrink-0 snap-start sm:w-44 md:w-52">
                <Link href={`/dp/${p.slug}`} className="group flex flex-col gap-1.5">
                  <span className="relative block aspect-square overflow-hidden rounded-[4px] bg-[#f7f7f7]">
                    <Image
                      src={p.images[0] || '/placeholder.svg'}
                      alt={p.name}
                      fill
                      sizes="208px"
                      className="object-contain p-3 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>

                  {variant === 'deal' ? (
                    <span className="flex flex-col gap-1 pt-0.5">
                      <span className="flex items-center gap-1.5">
                        <span className="rounded-[2px] bg-deal px-1.5 py-0.5 text-[11px] font-bold text-white">
                          {off}% off
                        </span>
                        <span className="text-[11px] font-bold text-deal">Limited time deal</span>
                      </span>
                      <span className="flex items-baseline gap-1.5 text-sm">
                        <span className="text-base font-bold text-foreground">{formatINR(p.price)}</span>
                        {off > 0 && (
                          <span className="text-xs text-muted-foreground">
                            M.R.P.: <s>{formatINR(p.mrp)}</s>
                          </span>
                        )}
                      </span>
                    </span>
                  ) : (
                    <span className="flex flex-col gap-0.5 pt-0.5">
                      <span className="flex items-baseline gap-1.5">
                        <span className="text-base font-bold text-foreground">{formatINR(p.price)}</span>
                        {off > 0 && (
                          <span className="text-xs font-medium text-deal">-{off}%</span>
                        )}
                      </span>
                      <Rating value={p.rating} count={p.reviewCount} />
                    </span>
                  )}

                  <span className="line-clamp-2 text-[13.5px] leading-snug text-foreground group-hover:text-link-hover">
                    {p.name}
                  </span>
                  {p.offerLabel && (
                    <span className="truncate text-[11px] font-medium text-[#007600]">{p.offerLabel}</span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Scroll right"
          className="absolute right-0 top-1/2 z-10 hidden h-24 w-11 -translate-y-1/2 items-center justify-center rounded-l-sm bg-white/95 text-foreground shadow-md ring-1 ring-border transition-opacity hover:bg-white md:flex md:opacity-85 md:group-hover/rail:opacity-100"
        >
          <ChevronRight className="size-7" />
        </button>
      </div>
    </section>
  )
}
