'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'
import { useShop } from '@/store/shop'

export default function LoginPage() {
  const router = useRouter()
  const login = useShop((s) => s.login)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      toast.error('Please enter your email or mobile number and password')
      return
    }
    try {
      const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email.trim(), password }) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Unable to sign in.')
      login({ name: result.user.name, email: result.user.email })
      toast.success(`Welcome back, ${result.user.name}!`)
      router.push('/account')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to sign in.')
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
        <h1 className="text-2xl font-medium text-foreground">Sign in</h1>
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-xs font-bold">
            Email or mobile phone number
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.in"
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm font-normal outline-none focus:border-link focus:ring-2 focus:ring-ring/30"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-bold">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="h-9 rounded-sm border border-input bg-card px-3 text-sm font-normal outline-none focus:border-link focus:ring-2 focus:ring-ring/30"
            />
          </label>
          <button
            type="submit"
            className="mt-1 h-9 rounded-lg bg-cta text-sm font-medium text-cta-foreground shadow-xs hover:bg-cta-hover"
          >
            Sign in
          </button>
        </form>

        <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
          By continuing, you agree to Kartly.in&apos;s demo{' '}
          <Link href="/customer-service" className="text-link hover:underline">
            Conditions of Use
          </Link>{' '}
          and{' '}
          <Link href="/customer-service" className="text-link hover:underline">
            Privacy Notice
          </Link>
          .
        </p>
      </div>

      <div className="relative my-5 w-full text-center">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border" />
        </div>
        <span className="relative bg-background px-3 text-xs text-muted-foreground">New to Kartly?</span>
      </div>

      <Link
        href="/register"
        className="flex h-9 w-full items-center justify-center rounded-lg border border-border bg-card text-sm font-medium shadow-xs hover:bg-secondary"
      >
        Create your Kartly account
      </Link>
    </main>
  )
}
