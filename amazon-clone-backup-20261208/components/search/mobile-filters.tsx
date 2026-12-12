'use client'

import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { SlidersHorizontal, X } from 'lucide-react'
import { FilterSidebar } from './filter-sidebar'

export function MobileFilters() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDialogElement>(null)
  const params = useSearchParams()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [params])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 rounded-lg border border-input bg-secondary px-2.5 py-1 text-xs font-medium shadow-xs lg:hidden"
      >
        <SlidersHorizontal className="size-3.5" aria-hidden /> Filters
      </button>
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        className="mb-0 mt-auto h-[80dvh] max-h-[80dvh] w-full max-w-none rounded-t-xl bg-card p-0 text-card-foreground backdrop:bg-foreground/60"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card px-4 py-3">
          <h2 className="font-bold">Filters</h2>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close filters">
            <X className="size-5" />
          </button>
        </div>
        <div className="p-4">{open && <FilterSidebar />}</div>
      </dialog>
    </>
  )
}
