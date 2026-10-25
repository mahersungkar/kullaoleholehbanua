'use client'

import { LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export function LogoutButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh() // Clear any cached server data
  }

  return (
    <button 
      onClick={handleLogout}
      title={compact ? 'Keluar' : undefined}
      className={`w-full flex items-center gap-3 px-4 py-3 ${compact ? 'justify-center' : ''} rounded-xl hover:bg-red-500/20 text-red-300 hover:text-red-200 transition-colors text-sm font-semibold`}
    >
      <LogOut size={18} />
      {!compact && 'Keluar'}
    </button>
  )
}
