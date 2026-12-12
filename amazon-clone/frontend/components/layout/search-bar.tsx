'use client'

import { useId, useMemo, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronDown, Clock, Search, X } from 'lucide-react'
import { categories, products } from '@/lib/catalog'
import { useHydrated, useShop } from '@/store/shop'

export function SearchBar() {
  const router = useRouter()
  const params = useSearchParams()
  const [query, setQuery] = useState(params.get('k') ?? '')
  const [category, setCategory] = useState(params.get('category') ?? '')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()
  const hydrated = useHydrated()
  const recent = useShop((s) => s.recentSearches)
  const addRecentSearch = useShop((s) => s.addRecentSearch)
  const clearRecentSearches = useShop((s) => s.clearRecentSearches)

  const selectedLabel = category
    ? categories.find((c) => c.slug === category)?.name ?? 'All'
    : 'All'

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return hydrated ? recent.map((r) => ({ label: r, recent: true })) : []
    const seen = new Set<string>()
    const out: { label: string; recent: boolean }[] = []
    for (const p of products) {
      if (category && p.category !== category) continue
      const text = `${p.brand} ${p.name}`.toLowerCase()
      if (!text.includes(q)) continue
      const label = p.name.split(/[|(]/)[0].trim()
      if (seen.has(label)) continue
      seen.add(label)
      out.push({ label, recent: false })
      if (out.length >= 8) break
    }
    return out
  }, [query, category, recent, hydrated])

  function submit(term: string) {
    const t = term.trim()
    const sp = new URLSearchParams()
    if (t) sp.set('k', t)
    if (category) sp.set('category', category)
    if (t) addRecentSearch(t)
    setOpen(false)
    setActive(-1)
    inputRef.current?.blur()
    router.push(`/s${sp.toString() ? `?${sp}` : ''}`)
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setActive((i) => Math.min(suggestions.length - 1, i + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(-1, i - 1))
    } else if (e.key === 'Escape') {
      setOpen(false)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      submit(active >= 0 ? suggestions[active].label : query)
    }
  }

  const showList = open && suggestions.length > 0

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        submit(query)
      }}
      className="relative flex h-10 w-full rounded-[4px] bg-card text-card-foreground focus-within:ring-3 focus-within:ring-[#ff9900]"
    >
      <div className="relative hidden shrink-0 sm:flex">
        <label htmlFor={`${listId}-cat`} className="sr-only">
          Search in category
        </label>
        <div
          aria-hidden="true"
          className="pointer-events-none flex h-10 items-center gap-1 rounded-l-[4px] border-r border-[#cdcdcd] bg-[#e6e6e6] px-2.5 text-xs text-[#555555]"
        >
          <span className="max-w-28 truncate">{selectedLabel}</span>
          <ChevronDown className="size-3.5 shrink-0" />
        </div>
        <select
          id={`${listId}-cat`}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <label htmlFor={`${listId}-q`} className="sr-only">
        Search Kartly.in
      </label>
      <input
        ref={inputRef}
        id={`${listId}-q`}
        type="text"
        autoComplete="off"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        placeholder="Search Kartly.in"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
          setActive(-1)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={onKeyDown}
        className="min-w-0 flex-1 rounded-l-[4px] bg-transparent px-3 text-[15px] text-foreground outline-none placeholder:text-[#767676] sm:rounded-none"
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery('')
            inputRef.current?.focus()
          }}
          className="flex w-8 items-center justify-center text-muted-foreground hover:text-foreground"
          aria-label="Clear search"
        >
          <X className="size-4" />
        </button>
      )}
      <button
        type="submit"
        className="flex w-[45px] shrink-0 items-center justify-center rounded-r-[4px] bg-search-btn text-nav transition-colors hover:bg-search-btn-hover"
        aria-label="Go"
      >
        <Search className="size-5" strokeWidth={2.5} />
      </button>

      {showList && (
        <ul
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-full z-50 mt-0.5 overflow-hidden rounded-b-md border border-border bg-popover py-1 text-popover-foreground shadow-xl"
        >
          {!query.trim() && (
            <li className="flex items-center justify-between px-3 py-1.5 text-xs font-semibold text-muted-foreground">
              Recent searches
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={clearRecentSearches}
                className="font-normal text-link hover:underline"
              >
                Clear
              </button>
            </li>
          )}
          {suggestions.map((s, i) => (
            <li
              key={s.label}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => submit(s.label)}
              onMouseEnter={() => setActive(i)}
              className={`flex cursor-pointer items-center gap-2.5 px-3 py-2 text-sm ${i === active ? 'bg-secondary font-medium' : ''}`}
            >
              {s.recent ? (
                <Clock className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              ) : (
                <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              )}
              <span className="truncate">{s.label}</span>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}
