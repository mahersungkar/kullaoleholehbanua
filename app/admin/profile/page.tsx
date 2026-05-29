'use client'

import { useState, useEffect } from 'react'
import { User, Lock, Mail, Shield, Save, Loader2, ArrowLeft, Camera } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'
import Swal from 'sweetalert2'
import { supabase } from '@/lib/supabase'

export default function AdminProfilePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUser(user)
        // Fetch from admin_profiles
        const { data: profile } = await supabase
          .from('admin_profiles')
          .select('*')
          .eq('user_id', user.id)
          .single()

        setFormData(prev => ({
          ...prev,
          name: profile?.name || user.user_metadata?.full_name || 'Admin Pusat',
          email: user.email || ''
        }))
      }
      setIsLoading(false)
    }
    loadProfile()
  }, [])

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSaving) return
    
    // Validasi Dasar
    if (!formData.name || !formData.email) {
      toast.error('Nama dan Email tidak boleh kosong')
      return
    }

    setIsSaving(true)
    const toastId = toast.loading('Menghubungkan ke database...')
    
    try {
      // 1. CEK DUPLIKASI (Jika email berubah)
      if (formData.email !== user?.email) {
        const { data: existing } = await supabase
          .from('admin_profiles')
          .select('id')
          .eq('email', formData.email)
          .maybeSingle()
        
        if (existing) {
          throw new Error('Email ini sudah digunakan oleh admin lain')
        }

        // Jalankan Update Auth Email (Membutuhkan Verifikasi Inbox)
        const { error: authError } = await supabase.auth.updateUser({
          email: formData.email
        })
        if (authError) throw authError
        toast.info('Verifikasi dikirim ke email baru. Cek inbox Anda!', { duration: 5000 })
      }

      // 2. UPDATE DATABASE (admin_profiles)
      const { error: profileError } = await supabase
        .from('admin_profiles')
        .upsert({
          user_id: user.id,
          name: formData.name,
          email: formData.email,
          updated_at: new Date().toISOString()
        })

      if (profileError) throw profileError

      // 3. VERIFIKASI AKHIR: Ambil ulang data dari DB untuk memastikan
      const { data: verifiedProfile } = await supabase
        .from('admin_profiles')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (verifiedProfile) {
        toast.success(`Profil "${verifiedProfile.name}" tersinkronisasi dengan database!`, { id: toastId })
        // Update state lokal agar UI segar
        setFormData(prev => ({ ...prev, name: verifiedProfile.name }))
      }

    } catch (error: any) {
      toast.error(error.message || 'Gagal tersambung ke database', { id: toastId })
    } finally {
      setIsSaving(false)
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.newPassword || !formData.confirmPassword) {
      toast.error('Mohon isi semua field password')
      return
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('Konfirmasi password tidak cocok')
      return
    }

    if (formData.newPassword.length < 6) {
      toast.error('Password baru minimal 6 karakter')
      return
    }

    setIsSaving(true)
    
    const { error } = await supabase.auth.updateUser({
      password: formData.newPassword
    })

    if (error) {
      Swal.fire({
        icon: 'error',
        title: 'Gagal Ganti Password',
        text: error.message,
        confirmButtonColor: '#003358'
      })
    } else {
      Swal.fire({
        icon: 'success',
        title: 'Berhasil',
        text: 'Password berhasil diperbarui!',
        confirmButtonColor: '#003358'
      })
      setFormData({
        ...formData,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      })
    }
    setIsSaving(false)
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
        <Loader2 size={40} className="animate-spin mb-4 text-kulla-emerald-600" />
        <p className="font-medium">Memuat profil administrator...</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black text-kulla-emerald-900 uppercase tracking-tighter">
            Profil <span className="text-kulla-gold-600">Administrator</span>
          </h1>
          <p className="text-gray-500 font-medium">Kelola informasi akun dan keamanan Anda.</p>
        </div>
        <Link href="/admin" className="flex items-center gap-2 text-gray-500 hover:text-kulla-emerald-900 transition-colors font-bold text-sm bg-white px-5 py-2.5 rounded-xl border border-gray-100 shadow-sm">
          <ArrowLeft size={18} />
          Kembali ke Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Kolom Kiri: Avatar Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 p-8 text-center relative overflow-hidden">
            {/* Dekorasi Background */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-kulla-emerald-900 to-kulla-emerald-800 -z-0" />
            
            <div className="relative z-10 pt-8">
              <div className="relative inline-block">
                <div className="w-32 h-32 rounded-full bg-white p-2 shadow-lg mx-auto">
                  <div className="w-full h-full rounded-full bg-kulla-emerald-100 flex items-center justify-center text-kulla-emerald-800 text-4xl font-black border-4 border-white shadow-inner">
                    AD
                  </div>
                </div>
                <button className="absolute bottom-0 right-0 p-2.5 bg-kulla-gold-500 text-white rounded-full border-4 border-white shadow-lg hover:bg-kulla-gold-600 transition-colors">
                  <Camera size={18} />
                </button>
              </div>

              <h2 className="mt-6 font-display font-black text-2xl text-gray-900">{formData.name || 'Admin Pusat'}</h2>
              <p className="text-sm font-black text-kulla-gold-600 uppercase tracking-widest mb-6">Super Admin</p>
              
              <div className="pt-6 border-t border-gray-100 flex flex-col gap-3">
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-2xl text-left border border-gray-100">
                  <Mail size={16} className="text-gray-400" />
                  <div className="overflow-hidden">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Terdaftar</p>
                    <p className="text-sm font-bold text-gray-700 truncate">{formData.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-2xl text-left border border-gray-100">
                  <Shield size={16} className="text-gray-400" />
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Level Akses</p>
                    <p className="text-sm font-bold text-gray-700">Full Access / Owner</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Forms */}
        <div className="md:col-span-2 space-y-8">
          {/* Form Informasi Umum */}
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h3 className="font-display font-black text-xl text-kulla-emerald-900 uppercase tracking-tight flex items-center gap-3">
                <User className="text-kulla-gold-500" /> Informasi Umum
              </h3>
            </div>
            <form onSubmit={handleUpdateProfile} className="p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Nama Lengkap</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-kulla-emerald-800/10 focus:border-kulla-emerald-500 transition-all font-bold text-gray-700"
                    placeholder="Masukkan nama"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-kulla-emerald-800/10 focus:border-kulla-emerald-500 transition-all font-bold text-gray-700"
                    placeholder="admin@kulla.banua"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex items-center gap-3 bg-kulla-emerald-800 hover:bg-kulla-emerald-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-lg shadow-kulla-emerald-900/20 hover:-translate-y-1 disabled:opacity-50"
                >
                  {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>

          {/* Form Ganti Password */}
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-red-50/30">
              <h3 className="font-display font-black text-xl text-red-900 uppercase tracking-tight flex items-center gap-3">
                <Lock className="text-kulla-gold-600" /> Keamanan & Password
              </h3>
            </div>
            <form onSubmit={handleChangePassword} className="p-8 space-y-6">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Password Baru</label>
                  <input
                    type="password"
                    value={formData.newPassword}
                    onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-red-900/5 focus:border-kulla-gold-500 transition-all font-bold text-gray-700"
                    placeholder="Minimal 6 karakter"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Konfirmasi Password</label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-red-900/5 focus:border-kulla-gold-500 transition-all font-bold text-gray-700"
                    placeholder="Ulangi password baru"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex items-center gap-3 bg-red-800 hover:bg-red-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-lg shadow-red-900/20 hover:-translate-y-1 disabled:opacity-50"
                >
                  {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Lock size={18} />}
                  Perbarui Keamanan
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
