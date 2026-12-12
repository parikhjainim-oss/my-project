import { formatINR } from '@/lib/format'
import { discountPercent } from '@/lib/catalog'

export function Price({ price, mrp, size = 'md' }: { price: number; mrp: number; size?: 'md' | 'lg' }) {
  const off = discountPercent({ price, mrp })
  const big = size === 'lg'
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-start gap-2">
        {off > 0 && (
          <span className={`${big ? 'text-2xl' : 'text-lg'} font-light leading-none text-deal`}>-{off}%</span>
        )}
        <span className="flex items-start leading-none">
          <span className={`${big ? 'mt-0.5 text-sm' : 'mt-0.5 text-xs'}`}>₹</span>
          <span className={`${big ? 'text-3xl' : 'text-2xl'} font-medium tracking-tight`}>
            {formatINR(price).slice(1)}
          </span>
        </span>
      </div>
      {off > 0 && (
        <span className="text-xs text-muted-foreground">
          M.R.P.: <s>{formatINR(mrp)}</s>
        </span>
      )}
    </div>
  )
}
