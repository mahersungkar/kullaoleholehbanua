'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        setIsAuthenticated(false)
        router.push('/login')
      } else {
        setIsAuthenticated(true)
      }
    }

    checkAuth()

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!session) {
          setIsAuthenticated(false)
          router.push('/login')
        } else {
          setIsAuthenticated(true)
        }
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [router])

  // Optional: show a loading spinner while checking auth
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-kulla-emerald-900"></div>
      </div>
    )
  }

  // Double check in case of race condition during redirect
  if (!isAuthenticated && pathname.startsWith('/admin')) {
    return null
  }

  return <>{children}</>
}
