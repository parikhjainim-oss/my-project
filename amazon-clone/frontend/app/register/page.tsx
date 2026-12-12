'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'
import { useShop } from '@/store/shop'

export default function RegisterPage() {
  const router = useRouter()
  const login = useShop((s) => s.login)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || password.length < 8) {
      toast.error('Please enter your name, email, and a password of at least 8 characters')
      return
    }
    try {
      const response = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name.trim(), email: email.trim(), phone: phone.trim(), password }) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Unable to create account.')
      login({ name: result.user.name, email: result.user.email, phone: phone.trim() || undefined })
      toast.success(`Account created! Welcome to Kartly.in, ${name.trim()}`)
      router.push('/account')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to create account.')
    }
  }

  return (
    <main className="mx-auto flex max-w-md flex-col items-center px-4 py-8">
      <Link href="/" className="mb-5 flex flex-col items-start">
        <span className="flex items-baseline gap-0.5 leading-none">
          <span className="text-3xl font-extrabold tracking-tight text-foreground">kartly</span>
          <span className="text-base font-semibold text-[#ff9900]">.in</span>
        </span>
        <svg viewBox="0 0 84 12" className="-mt-0.5 h-2.5 w-20" fill="none" aria-hidden="true">
          <path d="M4 2.5C22 11 54 11.5 74 3.5" stroke="#ff9900" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M68 1.5L75.5 3.2L72 9.5" stroke="#ff9900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>

      <div className="w-full rounded-lg border border-border bg-card p-6 shadow-xs">
        <h1 className="text-2xl font-medium text-foreground">Create Account</h1>
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-xs font-bold">
            Your name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="First and last name"
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm font-normal outline-none focus:border-link"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-bold">
            Mobile number (optional)
            <input
              inputMode="numeric"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              placeholder="10-digit mobile number"
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm font-normal outline-none focus:border-link"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-bold">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.in"
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm font-normal outline-none focus:border-link"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-bold">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm font-normal outline-none focus:border-link"
            />
          </label>
          <button
            type="submit"
            className="mt-1 h-9 rounded-lg bg-cta text-sm font-medium text-cta-foreground shadow-xs hover:bg-cta-hover"
          >
            Create your Kartly account
          </button>
        </form>

        <hr className="my-4 border-border" />
        <p className="text-xs text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-link hover:text-link-hover hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}
