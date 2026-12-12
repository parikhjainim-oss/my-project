'use client'

import { useEffect } from 'react'
import { useShop } from '@/store/shop'

export function SessionSync() {
  const login = useShop((state) => state.login)
  const logout = useShop((state) => state.logout)
  useEffect(() => {
    let active = true
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((response) => response.json())
      .then((result) => {
        if (!active) return
        if (result.user) login({ name: result.user.name, email: result.user.email })
        else logout()
      })
      .catch(() => {})
    return () => { active = false }
  }, [login, logout])
  return null
}
