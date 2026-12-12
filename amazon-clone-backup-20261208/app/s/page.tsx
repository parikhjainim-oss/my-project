import type { Metadata } from 'next'
import Link from 'next/link'
import { SearchX } from 'lucide-react'
import { categories, getCategory, type SearchParams } from '@/lib/catalog'
import { searchCatalog } from '@/lib/server/product-catalog'
import { ProductCard } from '@/components/product/product-card'
import { FilterSidebar } from '@/components/search/filter-sidebar'
import { SortSelect } from '@/components/search/sort-select'
import { MobileFilters } from '@/components/search/mobile-filters'

type Props = { searchParams: Promise<SearchParams> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp = await searchParams
  const cat = sp.category ? getCategory(sp.category)?.name : undefined
  return { title: sp.k ? `Results for "${sp.k}"` : cat ?? 'All products' }
}

function pageHref(sp: SearchParams, page: number) {
  const q = new URLSearchParams()
  for (const [k, v] of Object.entries(sp)) {
    if (k === 'page' || v === undefined) continue
    for (const val of Array.isArray(v) ? v : [v]) q.append(k, val)
  }
  if (page > 1) q.set('page', String(page))
  return `/s?${q}`
}

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams
  const { items, total, page, pageCount } = await searchCatalog(sp)
  const cat = sp.category ? getCategory(sp.category) : undefined
  const start = total === 0 ? 0 : (page - 1) * 12 + 1
  const end = Math.min(total, page * 12)

  return (
    <main>
      <div className="border-b border-border bg-card shadow-xs">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-3 py-2.5 md:px-5">
          <p className="text-sm">
            {start}-{end} of {total} results
            {sp.k && (
              <>
                {' '}
                for <span className="font-bold text-link-hover">{`"${sp.k}"`}</span>
              </>
            )}
            {cat && !sp.k && (
              <>
                {' '}
                in <span className="font-bold text-link-hover">{cat.name}</span>
              </>
            )}
            {sp.tag && !sp.k && !cat && (
              <>
                {' '}
                in <span className="font-bold capitalize text-link-hover">{sp.tag}s</span>
              </>
            )}
          </p>
          <div className="flex items-center gap-2">
            <MobileFilters />
            <SortSelect />
          </div>
        </div>
      </div>

      {/* Category Quick Strip */}
      <div className="border-b border-border bg-secondary/70">
        <div className="no-scrollbar mx-auto flex max-w-[1500px] items-center gap-2 overflow-x-auto px-3 py-2 text-xs md:px-5">
          <Link
            href="/s"
            className={`shrink-0 rounded-full border px-3 py-1 font-medium transition-colors ${
              !cat && !sp.tag ? 'border-nav bg-nav text-white' : 'border-border bg-card hover:bg-muted'
            }`}
          >
            All Categories
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/s?category=${c.slug}`}
              className={`shrink-0 rounded-full border px-3 py-1 font-medium transition-colors ${
                cat?.slug === c.slug ? 'border-nav bg-nav text-white' : 'border-border bg-card hover:bg-muted'
              }`}
            >
              {c.name}
            </Link>
          ))}
          <Link
            href="/s?tag=deal"
            className={`shrink-0 rounded-full border px-3 py-1 font-medium transition-colors ${
              sp.tag === 'deal' ? 'border-deal bg-deal text-white' : 'border-border bg-card text-deal hover:bg-muted'
            }`}
          >
            Today&apos;s Deals
          </Link>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1500px] gap-5 px-3 py-4 md:px-5">
        <aside className="hidden w-60 shrink-0 lg:block" aria-label="Filters">
          <div className="sticky top-28 rounded-[4px] bg-card p-4 shadow-xs">
            <FilterSidebar />
          </div>
        </aside>

        <section className="min-w-0 flex-1" aria-label="Results">
          <div className="mb-3 flex flex-col gap-0.5">
            <h1 className="text-xl font-bold text-foreground">
              {cat ? cat.name : sp.tag === 'deal' ? "Today's Deals" : sp.tag === 'bestseller' ? 'Best Sellers' : 'Results'}
            </h1>
            {cat && <p className="text-xs text-muted-foreground">{cat.description}</p>}
          </div>

          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-[4px] bg-card px-6 py-16 text-center shadow-xs">
              <SearchX className="size-12 text-muted-foreground" aria-hidden />
              <h2 className="text-lg font-bold">No results found</h2>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                Try checking your spelling, using more general terms, or removing some filters.
              </p>
              <Link
                href="/s"
                className="mt-2 rounded-full bg-cta px-5 py-2 text-sm font-medium text-cta-foreground hover:bg-cta-hover"
              >
                Clear all filters
              </Link>
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
              {items.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          )}

          {pageCount > 1 && (
            <nav aria-label="Pagination" className="mt-6 flex justify-center">
              <ul className="flex overflow-hidden rounded-md border border-border bg-card text-sm">
                <li>
                  {page > 1 ? (
                    <Link href={pageHref(sp, page - 1)} className="block px-4 py-2 hover:bg-muted">
                      Previous
                    </Link>
                  ) : (
                    <span className="block px-4 py-2 text-muted-foreground">Previous</span>
                  )}
                </li>
                {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                  <li key={n} className="border-l border-border">
                    <Link
                      href={pageHref(sp, n)}
                      aria-current={n === page ? 'page' : undefined}
                      className={`block px-4 py-2 ${n === page ? 'bg-foreground/5 font-bold' : 'hover:bg-muted'}`}
                    >
                      {n}
                    </Link>
                  </li>
                ))}
                <li className="border-l border-border">
                  {page < pageCount ? (
                    <Link href={pageHref(sp, page + 1)} className="block px-4 py-2 hover:bg-muted">
                      Next
                    </Link>
                  ) : (
                    <span className="block px-4 py-2 text-muted-foreground">Next</span>
                  )}
                </li>
              </ul>
            </nav>
          )}
        </section>
      </div>
    </main>
  )
}
