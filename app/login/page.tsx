'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Image from 'next/image'
import Swal from 'sweetalert2'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Check if already logged in
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session) {
        router.push('/admin')
      }
    }
    checkSession()
  }, [router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      Swal.fire({
        icon: 'error',
        title: 'Login Gagal',
        text: error.message === 'Invalid login credentials' ? 'Email atau Password salah' : error.message,
        confirmButtonColor: '#003358'
      })
    } else {
      Swal.fire({
        icon: 'success',
        title: 'Login Berhasil',
        text: 'Selamat datang di Dashboard KULLA',
        timer: 1500,
        showConfirmButton: false
      })
      // Gunakan window.location agar terjadi full reload & middleware terbaca sempurna
      window.location.href = '/admin'
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-kulla-emerald-900 p-8 flex justify-center">
          <div className="relative w-32 h-16">
            <Image
              src="/kulla_logo.png"
              alt="KULLA Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
        <div className="p-8">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Admin Login</h2>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-kulla-gold-500 focus:bg-white bg-gray-50 outline-none shadow-none transition-all font-medium text-gray-700"
                placeholder="admin@kulla.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-kulla-gold-500 focus:bg-white bg-gray-50 outline-none shadow-none transition-all font-medium text-gray-700"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-kulla-emerald-900 hover:bg-kulla-emerald-800 text-white font-bold py-3 px-4 rounded-xl transition-colors disabled:opacity-50"
            >
              {loading ? 'Memproses...' : 'Masuk Dashboard'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
