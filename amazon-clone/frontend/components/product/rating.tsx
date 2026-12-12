import { Star } from 'lucide-react'
import { formatCount } from '@/lib/format'

export function Stars({ value, size = 'sm' }: { value: number; size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'size-5' : 'size-4'
  return (
    <span className="flex items-center" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, value - i))
        return (
          <span key={i} className={`relative ${cls}`}>
            <Star className={`absolute inset-0 ${cls} text-star`} strokeWidth={1.5} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className={`${cls} fill-star text-star`} strokeWidth={1.5} />
            </span>
          </span>
        )
      })}
    </span>
  )
}

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="flex items-center gap-1.5 text-sm">
      <span className="sr-only">{`Rated ${value} out of 5`}</span>
      <span className="text-foreground" aria-hidden>
        {value.toFixed(1)}
      </span>
      <Stars value={value} />
      {count !== undefined && (
        <span className="text-link">
          ({formatCount(count)}
          <span className="sr-only"> ratings</span>)
        </span>
      )}
    </span>
  )
}
