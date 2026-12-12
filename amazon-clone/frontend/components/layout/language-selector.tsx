'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { toast } from 'sonner'
import { useHydrated, useShop, type LanguageCode } from '@/store/shop'

const LANGUAGES: { code: LanguageCode; label: string; native: string }[] = [
  { code: 'EN', label: 'English', native: 'EN' },
  { code: 'HI', label: 'हिन्दी', native: 'HI' },
  { code: 'TA', label: 'தமிழ்', native: 'TA' },
  { code: 'TE', label: 'తెలుగు', native: 'TE' },
  { code: 'KN', label: 'ಕನ್ನಡ', native: 'KN' },
  { code: 'ML', label: 'മലയാളം', native: 'ML' },
  { code: 'BN', label: 'বাংলা', native: 'BN' },
  { code: 'MR', label: 'मराठी', native: 'MR' },
]

export function IndiaFlag({ className = 'h-3.5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 16" className={`shrink-0 rounded-[1px] ${className}`} aria-hidden="true">
      <rect width="24" height="5.33" fill="#FF9933" />
      <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
      <rect y="10.67" width="24" height="5.33" fill="#138808" />
      <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.6" />
      <circle cx="12" cy="8" r="0.45" fill="#000080" />
    </svg>
  )
}

export function LanguageSelector() {
  const hydrated = useHydrated()
  const language = useShop((s) => s.language)
  const setLanguage = useShop((s) => s.setLanguage)
  const [open, setOpen] = useState(false)
  const current = hydrated ? language : 'EN'

  return (
    <div
      className="relative hidden lg:block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Choose a language for shopping"
        className="flex h-[50px] items-center gap-1 rounded-xs border border-transparent px-2 text-nav-foreground hover:border-nav-foreground"
      >
        <IndiaFlag />
        <span className="text-sm font-bold leading-none">{current}</span>
        <ChevronDown className="size-3.5 text-nav-foreground/75" aria-hidden />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 w-56 rounded-sm border border-border bg-popover p-3 text-popover-foreground shadow-xl"
        >
          <p className="mb-2 text-xs font-semibold text-muted-foreground">Change language</p>
          <div className="flex flex-col gap-1">
            {LANGUAGES.map((l) => {
              const selected = current === l.code
              return (
                <button
                  key={l.code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => {
                    setLanguage(l.code)
                    setOpen(false)
                    toast.success(`Language preference set to ${l.label} (${l.code})`)
                  }}
                  className="flex items-center gap-2 rounded-xs px-1.5 py-1 text-left text-[13px] hover:bg-muted hover:text-link-hover"
                >
                  <span
                    className={`flex size-4 items-center justify-center rounded-full border ${
                      selected ? 'border-link-hover' : 'border-input'
                    }`}
                  >
                    {selected && <span className="size-2 rounded-full bg-link-hover" />}
                  </span>
                  <span className={selected ? 'font-bold text-foreground' : 'text-foreground'}>
                    {l.label} - {l.native}
                  </span>
                </button>
              )
            })}
          </div>
          <hr className="my-2 border-border" />
          <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <IndiaFlag className="h-3 w-4" />
            You are shopping on <strong className="text-foreground">Kartly.in</strong>
          </p>
        </div>
      )}
    </div>
  )
}
