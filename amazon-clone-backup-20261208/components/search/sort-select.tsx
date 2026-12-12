'use client'

import { useFilterNav } from './filter-sidebar'

const options = [
  ['featured', 'Featured'],
  ['price-asc', 'Price: Low to High'],
  ['price-desc', 'Price: High to Low'],
  ['rating', 'Avg. Customer Review'],
  ['popularity', 'Popularity'],
  ['newest', 'Newest Arrivals'],
]

export function SortSelect() {
  const { params, update } = useFilterNav()
  return (
    <label className="flex items-center gap-1.5 rounded-lg border border-input bg-secondary px-2.5 py-1 text-xs shadow-xs">
      <span className="text-muted-foreground">Sort by:</span>
      <select
        value={params.get('sort') ?? 'featured'}
        onChange={(e) => update((sp) => sp.set('sort', e.target.value))}
        className="bg-transparent font-medium outline-none"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  )
}
