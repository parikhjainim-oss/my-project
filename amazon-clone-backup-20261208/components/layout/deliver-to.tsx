'use client'

import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { useHydrated, useShop } from '@/store/shop'
import { cityForPincode, POPULAR_CITIES } from '@/lib/format'
import { Modal } from '@/components/shared/modal'
import { toast } from 'sonner'

export function DeliverTo({ compact = false }: { compact?: boolean }) {
  const hydrated = useHydrated()
  const pincode = useShop((s) => s.pincode)
  const addresses = useShop((s) => s.addresses)
  const setPincode = useShop((s) => s.setPincode)
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const shown = hydrated ? pincode : '560001'
  const city = cityForPincode(shown)

  function apply(e: React.FormEvent) {
    e.preventDefault()
    if (!/^[1-9][0-9]{5}$/.test(value)) {
      setError('Please enter a valid 6-digit Indian pincode')
      return
    }
    setPincode(value)
    setOpen(false)
    toast.success(`Delivering to ${cityForPincode(value)} ${value}`)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setValue(shown)
          setError('')
          setOpen(true)
        }}
        className={
          compact
            ? 'flex items-center gap-1 text-left text-xs'
            : 'flex h-[50px] items-end gap-1 rounded-xs border border-transparent px-2 py-1.5 text-left leading-tight text-nav-foreground hover:border-nav-foreground'
        }
      >
        {compact ? (
          <span>
            Delivering to <span className="font-semibold">{city} {shown}</span>
          </span>
        ) : (
          <>
            <MapPin className="mb-0.5 size-[18px] shrink-0" aria-hidden />
            <span className="flex flex-col">
              <span className="text-[12px] leading-none text-nav-foreground/80">
                Delivering to {city} {shown}
              </span>
              <span className="mt-0.5 text-[14px] font-bold leading-none">Update location</span>
            </span>
          </>
        )}
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Choose your location">
        <p className="text-xs leading-relaxed text-muted-foreground">
          Select a delivery location to see product availability and delivery options across India.
        </p>

        {hydrated && addresses.length > 0 && (
          <div className="mt-3 flex flex-col gap-2">
            <p className="text-xs font-bold text-foreground">Your saved addresses</p>
            {addresses.slice(0, 2).map((a, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setPincode(a.pincode)
                  setOpen(false)
                  toast.success(`Delivering to ${a.city} ${a.pincode}`)
                }}
                className={`rounded-md border p-2.5 text-left text-xs transition-colors hover:bg-muted ${
                  shown === a.pincode ? 'border-link bg-accent' : 'border-border'
                }`}
              >
                <span className="font-bold">{a.name}</span> — {a.line1}, {a.city}{' '}
                <span className="font-semibold">{a.pincode}</span>
              </button>
            ))}
          </div>
        )}

        <form onSubmit={apply} className="mt-4 flex flex-col gap-2 border-t border-border pt-3">
          <label htmlFor="pincode" className="text-xs font-bold">
            Or enter an Indian pincode
          </label>
          <div className="flex gap-2">
            <input
              id="pincode"
              inputMode="numeric"
              maxLength={6}
              placeholder="e.g. 400001"
              value={value}
              onChange={(e) => {
                setValue(e.target.value.replace(/\D/g, ''))
                setError('')
              }}
              aria-invalid={!!error}
              aria-describedby={error ? 'pincode-error' : undefined}
              className="h-9 flex-1 rounded-md border border-input px-3 text-sm outline-none focus:border-link focus:ring-2 focus:ring-ring/30"
            />
            <button
              type="submit"
              className="h-9 rounded-md border border-border bg-secondary px-4 text-sm font-medium shadow-xs hover:bg-muted"
            >
              Apply
            </button>
          </div>
          {error && (
            <p id="pincode-error" className="text-xs text-destructive">
              {error}
            </p>
          )}
        </form>

        <div className="mt-4 border-t border-border pt-3">
          <p className="mb-2 text-xs font-semibold text-muted-foreground">Popular cities</p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_CITIES.map((c) => (
              <button
                key={c.pincode}
                type="button"
                onClick={() => {
                  setPincode(c.pincode)
                  setOpen(false)
                  toast.success(`Delivering to ${c.city} ${c.pincode}`)
                }}
                className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs hover:border-link hover:bg-muted"
              >
                {c.city} ({c.pincode})
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </>
  )
}
