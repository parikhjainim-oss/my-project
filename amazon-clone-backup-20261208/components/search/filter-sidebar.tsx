'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { ChevronLeft } from 'lucide-react'
import { allBrands, categories } from '@/lib/catalog'
import { Stars } from '@/components/product/rating'

const priceRanges: [string, number, number | null][] = [
  ['Under ₹1,000', 0, 1000],
  ['₹1,000 - ₹5,000', 1000, 5000],
  ['₹5,000 - ₹20,000', 5000, 20000],
  ['₹20,000 - ₹50,000', 20000, 50000],
  ['Over ₹50,000', 50000, null],
]

export function useFilterNav() {
  const router = useRouter()
  const params = useSearchParams()
  return {
    params,
    update(mutate: (sp: URLSearchParams) => void) {
      const sp = new URLSearchParams(params.toString())
      mutate(sp)
      sp.delete('page')
      router.push(`/s?${sp}`, { scroll: false })
    },
  }
}

export function FilterSidebar() {
  const { params, update } = useFilterNav()
  const category = params.get('category')
  const brands = params.getAll('brand')
  const rating = params.get('rating')
  const discount = params.get('discount')
  const inStock = params.get('inStock') === '1'
  const [min, setMin] = useState(params.get('minPrice') ?? '')
  const [max, setMax] = useState(params.get('maxPrice') ?? '')
  const hasFilters = ['category', 'brand', 'rating', 'discount', 'inStock', 'minPrice', 'maxPrice', 'tag'].some((k) =>
    params.has(k),
  )

  const setParam = (key: string, value: string | null) =>
    update((sp) => {
      if (value === null || sp.get(key) === value) sp.delete(key)
      else sp.set(key, value)
    })

  return (
    <div className="flex flex-col gap-5 text-sm">
      {hasFilters && (
        <button
          type="button"
          onClick={() =>
            update((sp) => {
              const k = sp.get('k')
              const sort = sp.get('sort')
              for (const key of [...sp.keys()]) sp.delete(key)
              if (k) sp.set('k', k)
              if (sort) sp.set('sort', sort)
            })
          }
          className="w-fit text-link hover:text-link-hover hover:underline"
        >
          Clear all filters
        </button>
      )}

      <fieldset className="flex flex-col gap-1">
        <legend className="mb-1.5 font-bold">Category</legend>
        {category && (
          <button
            type="button"
            onClick={() => setParam('category', null)}
            className="flex items-center gap-1 text-left hover:text-link-hover"
          >
            <ChevronLeft className="size-3.5" aria-hidden /> Any Category
          </button>
        )}
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setParam('category', c.slug)}
            aria-pressed={category === c.slug}
            className={`py-0.5 text-left hover:text-link-hover ${category === c.slug ? 'font-bold' : category ? 'pl-4' : ''}`}
          >
            {c.name}
          </button>
        ))}
      </fieldset>

      <fieldset className="flex flex-col gap-1">
        <legend className="mb-1.5 font-bold">Customer Review</legend>
        {[4, 3].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setParam('rating', String(r))}
            aria-pressed={rating === String(r)}
            className={`flex items-center gap-1.5 py-0.5 hover:text-link-hover ${rating === String(r) ? 'font-bold' : ''}`}
          >
            <Stars value={r} />
            <span>& Up</span>
          </button>
        ))}
      </fieldset>

      <fieldset className="flex flex-col gap-1">
        <legend className="mb-1.5 font-bold">Brands</legend>
        <div className="flex max-h-56 flex-col gap-1.5 overflow-y-auto pr-1">
          {allBrands.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-2 hover:text-link-hover">
              <input
                type="checkbox"
                checked={brands.includes(b)}
                onChange={() =>
                  update((sp) => {
                    const next = brands.includes(b) ? brands.filter((x) => x !== b) : [...brands, b]
                    sp.delete('brand')
                    next.forEach((x) => sp.append('brand', x))
                  })
                }
                className="size-4 accent-link"
              />
              {b}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-1">
        <legend className="mb-1.5 font-bold">Price</legend>
        {priceRanges.map(([label, lo, hi]) => {
          const active = params.get('minPrice') === String(lo) && (params.get('maxPrice') ?? '') === (hi ? String(hi) : '')
          return (
            <button
              key={label}
              type="button"
              onClick={() =>
                update((sp) => {
                  if (active) {
                    sp.delete('minPrice')
                    sp.delete('maxPrice')
                  } else {
                    sp.set('minPrice', String(lo))
                    if (hi) sp.set('maxPrice', String(hi))
                    else sp.delete('maxPrice')
                  }
                })
              }
              aria-pressed={active}
              className={`py-0.5 text-left hover:text-link-hover ${active ? 'font-bold' : ''}`}
            >
              {label}
            </button>
          )
        })}
        <form
          className="mt-1.5 flex items-center gap-1.5"
          onSubmit={(e) => {
            e.preventDefault()
            update((sp) => {
              if (min) sp.set('minPrice', min)
              else sp.delete('minPrice')
              if (max) sp.set('maxPrice', max)
              else sp.delete('maxPrice')
            })
          }}
        >
          <label className="sr-only" htmlFor="min-price">
            Minimum price
          </label>
          <input
            id="min-price"
            inputMode="numeric"
            placeholder="₹ Min"
            value={min}
            onChange={(e) => setMin(e.target.value.replace(/\D/g, ''))}
            className="h-8 w-full min-w-0 rounded-md border border-input px-2 outline-none focus:border-link"
          />
          <label className="sr-only" htmlFor="max-price">
            Maximum price
          </label>
          <input
            id="max-price"
            inputMode="numeric"
            placeholder="₹ Max"
            value={max}
            onChange={(e) => setMax(e.target.value.replace(/\D/g, ''))}
            className="h-8 w-full min-w-0 rounded-md border border-input px-2 outline-none focus:border-link"
          />
          <button type="submit" className="h-8 shrink-0 rounded-md border border-input bg-card px-2.5 shadow-xs hover:bg-muted">
            Go
          </button>
        </form>
      </fieldset>

      <fieldset className="flex flex-col gap-1">
        <legend className="mb-1.5 font-bold">Discount</legend>
        {[10, 25, 40, 50].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setParam('discount', String(d))}
            aria-pressed={discount === String(d)}
            className={`py-0.5 text-left hover:text-link-hover ${discount === String(d) ? 'font-bold' : ''}`}
          >
            {d}% Off or more
          </button>
        ))}
      </fieldset>

      <fieldset>
        <legend className="mb-1.5 font-bold">Availability</legend>
        <label className="flex cursor-pointer items-center gap-2 hover:text-link-hover">
          <input
            type="checkbox"
            checked={inStock}
            onChange={() => setParam('inStock', inStock ? null : '1')}
            className="size-4 accent-link"
          />
          Include in-stock only
        </label>
      </fieldset>
    </div>
  )
}
