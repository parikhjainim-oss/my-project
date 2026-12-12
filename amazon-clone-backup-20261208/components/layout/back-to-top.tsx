'use client'

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="block w-full bg-nav-3 py-3.5 text-center text-[13px] font-medium text-nav-foreground transition-colors hover:bg-[#485769]"
    >
      Back to top
    </button>
  )
}
