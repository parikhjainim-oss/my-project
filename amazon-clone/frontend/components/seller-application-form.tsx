'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

type SellerApplication = {
  storeName: string
  description: string
  businessEmail: string
  phone: string
  verificationStatus: 'pending' | 'verified' | 'rejected'
}

export function SellerApplicationForm() {
  const [application, setApplication] = useState<SellerApplication | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ storeName: '', description: '', businessEmail: '', phone: '' })

  useEffect(() => {
    fetch('/api/sellers/me', { cache: 'no-store' })
      .then(async (response) => {
        const result = await response.json()
        if (response.ok && result.seller) setApplication(result.seller)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    try {
      const response = await fetch('/api/sellers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Could not submit your seller application.')
      setApplication(result.seller)
      toast.success('Your seller application was saved.')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not submit your application.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="text-sm text-muted-foreground">Loading seller account…</p>

  if (application) return (
    <section className="rounded-lg border border-border bg-card p-5">
      <h2 className="text-lg font-bold">{application.storeName}</h2>
      <p className="mt-1 text-sm text-muted-foreground">Application status: <span className="font-semibold capitalize text-foreground">{application.verificationStatus}</span></p>
      <p className="mt-3 text-sm">Your store details are saved to your MongoDB account.</p>
    </section>
  )

  return (
    <section className="rounded-lg border border-border bg-card p-5">
      <h2 className="text-xl font-bold">Apply to sell</h2>
      <p className="mt-1 text-sm text-muted-foreground">Sign in first. Your application will be saved to your account for review.</p>
      <form onSubmit={submit} className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-xs font-semibold">Store name
          <input required minLength={2} maxLength={100} value={form.storeName} onChange={(event) => setForm({ ...form, storeName: event.target.value })} className="h-10 rounded border border-input bg-background px-3 text-sm font-normal" />
        </label>
        <label className="grid gap-1 text-xs font-semibold">Business email
          <input required type="email" maxLength={254} value={form.businessEmail} onChange={(event) => setForm({ ...form, businessEmail: event.target.value })} className="h-10 rounded border border-input bg-background px-3 text-sm font-normal" />
        </label>
        <label className="grid gap-1 text-xs font-semibold">Contact mobile
          <input required inputMode="numeric" maxLength={10} value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value.replace(/\D/g, '') })} className="h-10 rounded border border-input bg-background px-3 text-sm font-normal" />
        </label>
        <label className="grid gap-1 text-xs font-semibold sm:col-span-2">What will your store sell?
          <textarea required minLength={20} maxLength={2000} rows={4} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="rounded border border-input bg-background px-3 py-2 text-sm font-normal" />
        </label>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button disabled={saving} className="rounded-full bg-cta px-6 py-2.5 text-sm font-bold text-cta-foreground disabled:opacity-60">
            {saving ? 'Saving…' : 'Submit seller application'}
          </button>
          <Link href="/login" className="text-sm text-link hover:underline">Sign in to your account</Link>
        </div>
      </form>
    </section>
  )
}
