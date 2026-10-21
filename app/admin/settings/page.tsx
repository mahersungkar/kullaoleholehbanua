'use client'

import { useState, useEffect } from 'react'
import { Save, Loader2, Image as ImageIcon, Plus, Trash2, Edit } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { compressAndConvertToWebP } from '@/lib/image-utils'
import { toast } from 'sonner'
import Image from 'next/image'
import Link from 'next/link'
import type { CuratedSectionContent, PesonaSectionContent } from '@/lib/site-content'
import Swal from 'sweetalert2'


export default function AdminSettingsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [waNumber, setWaNumber] = useState('')
  const [adminName, setAdminName] = useState('Admin Super')
  const [draggingField, setDraggingField] = useState<string | null>(null)
  
  const [curated, setCurated] = useState<any>({
    title1: '',
    title2: '',
    description: '',
    img_left: '',
    img_right: '',
    img_center: '',
    badge_text: ''
  })
  const [badges, setBadges] = useState<string[]>([])

  const [pesona, setPesona] = useState<PesonaSectionContent>({
    hashtag: '',
    title_main: '',
    title_gold: '',
    description1: '',
    description2: '',
    features: [],
    images: []
  })
  const [socialLinks, setSocialLinks] = useState({
    instagram: '',
    facebook: '',
    tiktok: ''
  })
  const [waGroupLink, setWaGroupLink] = useState('')
  const [waGroup, setWaGroup] = useState<any>({
    title_line1_black: 'Dapatkan',
    title_line1_gold: 'Penawaran',
    title_line2_gold: 'Eksklusif',
    title_line3_black: 'Langsung ke HP Anda',
    description: 'Gabung grup WhatsApp kami sekarang dan dapatkan notifikasi promo, koleksi terbaru, dan tips memilih oleh-oleh Kalimantan terbaik.',
    img_left: '',
    img_right: ''
  })
  // Keunggulan yang tampil di halaman detail produk (satu per baris)
  const [productHighlights, setProductHighlights] = useState('')
  const [footerInfo, setFooterInfo] = useState({
    description: '',
    address_bandara: '',
    address_pusat: ''
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    setIsLoading(true)
    try {
      const res = await fetch(`/api/site-content?t=${Date.now()}`, { cache: 'no-store' })
      if (!res.ok) throw new Error('Gagal memuat API')
      const data = await res.json()

      if (data.curated_section) setCurated(data.curated_section)
      if (data.pesona_section) setPesona(data.pesona_section)
      if (data['whatsapp-number']) setWaNumber(data['whatsapp-number'])
      if (data['admin-name']) setAdminName(data['admin-name'])
      if (data.social_links) {
        // Force object type to prevent string errors
        const links = typeof data.social_links === 'string' 
          ? JSON.parse(data.social_links) 
          : data.social_links
        setSocialLinks({
          instagram: links.instagram || '',
          facebook: links.facebook || '',
          tiktok: links.tiktok || ''
        })
      }
      if (data.whatsapp_group_link) setWaGroupLink(data.whatsapp_group_link)
      if (data.whatsapp_group_section) setWaGroup(data.whatsapp_group_section)
      if (data.footer_info) setFooterInfo(data.footer_info)
      if (data.product_badges) setBadges(data.product_badges)
      if (Array.isArray(data.product_highlights)) setProductHighlights(data.product_highlights.join('\n'))
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : 'Unknown error'
      toast.error('Gagal mengambil pengaturan: ' + msg)
    } finally {
      setIsLoading(false)
    }
  }

  const addNewBadge = async () => {
    const { value: name } = await Swal.fire({
      title: 'Tambah Badge Baru',
      input: 'text',
      inputLabel: 'Masukkan nama badge',
      inputPlaceholder: 'Contoh: Premium, Terlaris, Diskon',
      showCancelButton: true,
      confirmButtonColor: '#059669',
      inputValidator: (value) => {
        if (!value) return 'Nama badge tidak boleh kosong!'
        if (badges.includes(value)) return 'Badge ini sudah ada!'
      }
    })
    if (name) {
      setBadges(prev => [...prev, name])
      toast.success('Badge ditambahkan ke daftar')
      return name
    }
    return null
  }

  const handleSaveSingle = async (key: string, content: any, successMsg: string) => {
    setIsSaving(true)
    const toastId = toast.loading(`Menyimpan ${successMsg}...`)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const res = await fetch('/api/site-content', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ key, content })
      })
      if (!res.ok) throw new Error('Gagal menyimpan ke server')
      
      toast.success(`${successMsg} diperbarui!`, { id: toastId })
    } catch (error: any) {
      toast.error(error.message, { id: toastId })
    } finally {
      setIsSaving(false)
    }
  }

  const highlightsToArray = (text: string) => text.split(/\r?\n/).map(l => l.trim()).filter(Boolean)

  const handleSaveAll = async () => {
    setIsSaving(true)
    const toastId = toast.loading('Sedang menyimpan seluruh pengaturan...')
    try {
      // Langsung ambil session dari supabase client (lebih cepat)
      const { data: { session } } = await supabase.auth.getSession()
      
      const batch = [
        { key: 'admin-name', content: adminName },
        { key: 'whatsapp-number', content: waNumber },
        { key: 'whatsapp_group_link', content: waGroupLink },
        { key: 'curated_section', content: curated },
        { key: 'pesona_section', content: pesona },
        { key: 'whatsapp_group_section', content: waGroup },
        { key: 'social_links', content: socialLinks },
        { key: 'footer_info', content: footerInfo },
        { key: 'product_badges', content: badges },
        { key: 'product_highlights', content: highlightsToArray(productHighlights) }
      ]

      const res = await fetch('/api/site-content', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ batch })
      })

      if (!res.ok) {
        const errData = await res.json()
        throw new Error(errData.error || 'Gagal memperbarui pengaturan')
      }

      toast.success('Semua pengaturan berhasil disimpan', { id: toastId })
    } catch (error: any) {
      toast.error(error.message || 'Gagal menyimpan', { id: toastId })
    } finally {
      setIsSaving(false)
    }
  }

  const handleSaveCurated = async () => {
    setIsSaving(true)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const res = await fetch('/api/site-content', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ key: 'curated_section', content: curated })
      })
      if (!res.ok) throw new Error('Gagal ke server')
      toast.success('Koleksi Utama diperbarui.')
    } catch (error: any) {
      toast.error('Gagal simpan koleksi')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSavePesona = async () => {
    setIsSaving(true)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const res = await fetch('/api/site-content', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ key: 'pesona_section', content: pesona })
      })
      if (!res.ok) throw new Error('Gagal ke server')
      toast.success('Pesona Kalimantan diperbarui.')
    } catch (error: any) {
      toast.error('Gagal simpan pesona')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSaveWaGroup = async () => {
    setIsSaving(true)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const res = await fetch('/api/site-content', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ key: 'whatsapp_group_section', content: waGroup })
      })
      if (!res.ok) throw new Error('Gagal ke server')
      toast.success('Promosi WhatsApp diperbarui.')
    } catch (error: any) {
      toast.error('Gagal simpan promosi')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSaveSocial = async () => {
    setIsSaving(true)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const res = await fetch('/api/site-content', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ key: 'social_links', content: socialLinks })
      })
      if (!res.ok) throw new Error('Gagal ke server')
      toast.success('Link Media Sosial diperbarui.')
    } catch (error: any) {
      toast.error('Gagal simpan media sosial')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSaveFooterInfo = async () => {
    setIsSaving(true)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const res = await fetch('/api/site-content', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ key: 'footer_info', content: footerInfo })
      })
      if (!res.ok) throw new Error('Gagal ke server')
      toast.success('Pengaturan Footer diperbarui.')
    } catch (error: any) {
      toast.error('Gagal simpan footer')
    } finally {
      setIsSaving(false)
    }
  }


  const uploadFileToSection = async (file: File, section: 'curated' | 'pesona' | 'wagroup', field: string, index?: number) => {
    if (!file) return

    try {
      toast.loading('Mengoptimalkan & mengunggah gambar...')
      
      // KOMPRESI OTOMATIS: Ubah ke WebP dan perkecil ukuran
      const optimizedFile = await compressAndConvertToWebP(file)
      
      const fileName = `${Math.random()}.${optimizedFile.name.split('.').pop()}`
      const filePath = `site/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, optimizedFile)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('products')
        .getPublicUrl(filePath)

      if (section === 'curated') {
        setCurated({ ...curated, [field]: publicUrl })
      } else if (section === 'wagroup') {
        setWaGroup({ ...waGroup, [field]: publicUrl })
      } else if (section === 'pesona') {
        if (index !== undefined) {
          const newImages = [...pesona.images]
          newImages[index] = publicUrl
          setPesona({ ...pesona, images: newImages })
        }
      }
      toast.dismiss()
      toast.success('Gambar berhasil diunggah')
    } catch (err: unknown) {
      toast.dismiss()
      const msg = err instanceof Error ? err.message : 'Unknown error'
      toast.error('Gagal unggah: ' + msg)
    }
  }

  const handleUploadImage = async (section: 'curated' | 'pesona' | 'wagroup', field: string, index?: number) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = async (e: any) => {
      const file = e.target.files[0]
      await uploadFileToSection(file, section, field, index)
    }
    input.click()
  }

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault()
    setDraggingField(id)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setDraggingField(null)
  }

  const handleDrop = async (e: React.DragEvent, section: 'curated' | 'pesona' | 'wagroup', field: string, index?: number) => {
    e.preventDefault()
    setDraggingField(null)
    const file = e.dataTransfer.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      toast.error('File harus berupa gambar')
      return
    }
    await uploadFileToSection(file, section, field, index)
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
        <Loader2 size={40} className="animate-spin mb-4 text-kulla-emerald-600" />
        <p className="font-medium">Memuat pengaturan halaman...</p>
      </div>
    )
  }

  return (
    <div className="space-y-12 pb-20 relative">
      {/* GLOBAL SAVING OVERLAY */}
      {isSaving && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-[2px] z-[9999] flex items-center justify-center pointer-events-auto cursor-wait">
          <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 flex flex-col items-center gap-4 animate-in fade-in zoom-in duration-300">
            <Loader2 size={48} className="animate-spin text-kulla-emerald-600" />
            <p className="font-black text-kulla-emerald-900 tracking-widest text-sm uppercase">Menyimpan Seluruh Pengaturan...</p>
          </div>
        </div>
      )}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pengaturan Halaman Utama</h1>
          <p className="text-gray-500 mt-1">Kelola narasi dan aset visual pada halaman utama.</p>
        </div>
        <button 
          onClick={handleSaveAll}
          disabled={isSaving}
          className="flex items-center gap-3 bg-kulla-emerald-800 text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-kulla-emerald-900 transition-all shadow-xl shadow-kulla-emerald-900/20 hover:-translate-y-1 disabled:opacity-50"
        >
          {isSaving ? <Loader2 size={24} className="animate-spin" /> : <Save size={24} />}
          SIMPAN SELURUH PENGATURAN
        </button>
      </div>
      {/* SECTION: ADMIN PROFILE & WHATSAPP */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Admin Profile */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800">Profil Admin</h2>
          </div>
          <div className="p-8 space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-kulla-emerald-100 flex items-center justify-center text-kulla-emerald-800 font-bold text-2xl flex-shrink-0">
                {adminName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">Nama Admin</label>
                <input type="text" value={adminName} onChange={e => setAdminName(e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" />
              </div>
            </div>
            <button 
              onClick={() => handleSaveSingle('admin-name', adminName, 'Profil Admin')}
              disabled={isSaving} 
              className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-kulla-emerald-900 transition disabled:opacity-50 w-full justify-center"
            >
              {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              Simpan Profil
            </button>
          </div>
        </div>

        {/* WhatsApp Number */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800">Nomor WhatsApp</h2>
          </div>
          <div className="p-8 space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Nomor WhatsApp Admin</label>
              <p className="text-xs text-gray-500 mb-3">Nomor ini akan tampil sebagai icon mengambang di halaman pengunjung.</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#25d366]/10 rounded-full flex items-center justify-center text-[#25d366] shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <input type="text" value={waNumber} onChange={e => setWaNumber(e.target.value)} placeholder="62818123116" className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none font-mono text-lg" />
              </div>
            </div>
            <button 
              onClick={() => handleSaveSingle('whatsapp-number', waNumber, 'Nomor WhatsApp')}
              disabled={isSaving} 
              className="flex items-center gap-2 bg-[#25d366] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#1ebe5d] transition disabled:opacity-50 w-full justify-center"
            >
              {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              Simpan Nomor
            </button>
          </div>
        </div>

        {/* WhatsApp Group Link */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800">Grup WhatsApp</h2>
          </div>
          <div className="p-8 space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Link Grup WhatsApp</label>
              <p className="text-xs text-gray-500 mb-3">Link ini digunakan untuk tombol "Gabung Grup" di halaman utama.</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#25d366]/10 rounded-full flex items-center justify-center text-[#25d366] shrink-0">
                  <Plus size={24} />
                </div>
                <input type="text" value={waGroupLink} onChange={e => setWaGroupLink(e.target.value)} placeholder="https://chat.whatsapp.com/..." className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none font-mono text-sm" />
              </div>
            </div>
            <button 
              onClick={() => handleSaveSingle('whatsapp_group_link', waGroupLink, 'Link Grup')}
              disabled={isSaving} 
              className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-kulla-emerald-900 transition disabled:opacity-50 w-full justify-center"
            >
              {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              Simpan Link Grup
            </button>
          </div>
        </div>
      </div>

      {/* SECTION: SOCIAL MEDIA */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">Media Sosial</h2>
          <button 
            onClick={() => handleSaveSingle('social_links', socialLinks, 'Media Sosial')}
            disabled={isSaving}
            className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-kulla-emerald-900 transition disabled:opacity-50"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            Simpan Perubahan
          </button>
        </div>
        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700">Instagram URL</label>
            <input 
              type="text" 
              value={socialLinks.instagram}
              onChange={e => setSocialLinks({...socialLinks, instagram: e.target.value})}
              placeholder="https://instagram.com/..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700">Facebook URL</label>
            <input 
              type="text" 
              value={socialLinks.facebook}
              onChange={e => setSocialLinks({...socialLinks, facebook: e.target.value})}
              placeholder="https://facebook.com/..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700">TikTok URL</label>
            <input 
              type="text" 
              value={socialLinks.tiktok}
              onChange={e => setSocialLinks({...socialLinks, tiktok: e.target.value})}
              placeholder="https://tiktok.com/@..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
            />
          </div>
        </div>
      </div>


      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">Pengaturan Footer</h2>
          <button 
            onClick={() => handleSaveSingle('footer_info', footerInfo, 'Pengaturan Footer')}
            disabled={isSaving}
            className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-kulla-emerald-900 transition disabled:opacity-50"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            Simpan Perubahan
          </button>
        </div>
        <div className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Singkat Footer</label>
            <textarea 
              value={footerInfo.description}
              onChange={e => setFooterInfo({...footerInfo, description: e.target.value})}
              className="w-full h-24 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Alamat Cabang Bandara</label>
              <textarea 
                value={footerInfo.address_bandara}
                onChange={e => setFooterInfo({...footerInfo, address_bandara: e.target.value})}
                className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Alamat Cabang Pusat</label>
              <textarea 
                value={footerInfo.address_pusat}
                onChange={e => setFooterInfo({...footerInfo, address_pusat: e.target.value})}
                className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION: PRODUCT DETAIL HIGHLIGHTS */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">Keunggulan di Halaman Detail Produk</h2>
          <button 
            onClick={() => handleSaveSingle('product_highlights', highlightsToArray(productHighlights), 'Keunggulan Produk')}
            disabled={isSaving}
            className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-kulla-emerald-900 transition disabled:opacity-50"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            Simpan Perubahan
          </button>
        </div>
        <div className="p-8 space-y-2">
          <label className="block text-sm font-bold text-gray-700">Daftar Keunggulan (satu per baris)</label>
          <p className="text-xs text-gray-500">Tampil dengan ikon centang di bawah deskripsi setiap produk. Kosongkan untuk menyembunyikan.</p>
          <textarea 
            value={productHighlights}
            onChange={e => setProductHighlights(e.target.value)}
            placeholder={'Produk original dan bergaransi\nPengiriman cepat ke seluruh Indonesia'}
            className="w-full h-28 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
          />
        </div>
      </div>

      {/* SECTION: BEST SELLER CAROUSEL */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">1. Best Seller (Main Slide Utama)</h2>
          <button 
            onClick={() => handleSaveSingle('curated_section', curated, 'Koleksi Utama')}
            disabled={isSaving}
            className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-kulla-emerald-900 transition disabled:opacity-50"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            Simpan Perubahan
          </button>
        </div>
        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Headline 1 (Emas)</label>
              <input 
                type="text" 
                value={curated.title1}
                onChange={e => setCurated({...curated, title1: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Headline 2 (Putih)</label>
              <input 
                type="text" 
                value={curated.title2}
                onChange={e => setCurated({...curated, title2: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi</label>
              <textarea 
                value={curated.description}
                onChange={e => setCurated({...curated, description: e.target.value})}
                className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
              />
            </div>
          </div>
          <div className="space-y-6">
            <label className="block text-sm font-bold text-gray-700">Aset Visual (3 Foto Tumpuk)</label>
            <div className="grid grid-cols-3 gap-6">
              {[
                { field: 'img_left', badgeField: 'badge_left', label: 'Kiri' },
                { field: 'img_center', badgeField: 'badge_center', label: 'Tengah' },
                { field: 'img_right', badgeField: 'badge_right', label: 'Kanan' }
              ].map((item) => (
                <div key={item.field} className="space-y-3">
                  {/* Badge Selector on top of card */}
                  <div className="relative group/badge z-10">
                    <select 
                      value={curated[item.badgeField] || ''}
                      onChange={async (e) => {
                        const val = e.target.value
                        if (val === '__add_new__') {
                          const newName = await addNewBadge()
                          if (newName) {
                            setCurated({...curated, [item.badgeField]: newName})
                          }
                        } else {
                          setCurated({...curated, [item.badgeField]: val})
                        }
                      }}
                      className="w-full text-[10px] font-black uppercase tracking-widest px-2 py-2 bg-kulla-gold-50 border border-kulla-gold-200 rounded-lg text-kulla-gold-900 focus:outline-none focus:ring-1 focus:ring-kulla-gold-500 appearance-none cursor-pointer hover:bg-kulla-gold-100 transition-colors"
                    >
                      <option value="">Tanpa Badge</option>
                      {badges.map(b => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                      <option value="__add_new__" className="text-kulla-emerald-700 font-bold bg-white">
                        + Tambah Badge Baru...
                      </option>
                    </select>
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 flex items-center">
                      <Plus size={10} className="text-kulla-gold-900" />
                    </div>
                  </div>

                  <div 
                    onClick={() => handleUploadImage('curated', item.field)}
                    onDragOver={(e) => handleDragOver(e, `curated-${item.field}`)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, 'curated', item.field)}
                    className={`relative aspect-[3/4] rounded-xl border-2 border-dashed flex items-center justify-center cursor-pointer transition overflow-hidden group
                      ${draggingField === `curated-${item.field}` ? 'border-kulla-emerald-500 bg-kulla-emerald-50 scale-[1.02]' : 'border-gray-200 bg-gray-50 hover:bg-gray-100'}`}
                  >
                    {curated[item.field] ? (
                      <>
                        <Image src={curated[item.field]} alt="Preview" fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                           <button 
                            onClick={async (e) => { 
                              e.preventDefault();
                              e.stopPropagation(); 
                              const result = await Swal.fire({
                                title: 'Hapus Gambar?',
                                text: 'Gambar akan dihapus dari tampilan.',
                                icon: 'warning',
                                showCancelButton: true,
                                confirmButtonColor: '#ef4444',
                                cancelButtonColor: '#6b7280',
                                confirmButtonText: 'Ya, Hapus!'
                              });
                              if (result.isConfirmed) {
                                setCurated({ ...curated, [item.field]: '' });
                              }
                            }}
                            className="p-2 bg-red-500 text-white rounded-xl shadow-lg hover:bg-red-600 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center">
                        <ImageIcon size={20} className="text-gray-400" />
                        <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase">{item.label}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-gray-500 font-medium">
              * Pilih badge di atas setiap kartu untuk menampilkan label promo khusus.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION: PESONA */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">2. Pesona Kalimantan (Story Section)</h2>
          <button 
            onClick={() => handleSaveSingle('pesona_section', pesona, 'Pesona Kalimantan')}
            disabled={isSaving}
            className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-kulla-emerald-900 transition disabled:opacity-50"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            Simpan Perubahan
          </button>
        </div>
        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">Hashtag</label>
                <input 
                  type="text" 
                  value={pesona.hashtag}
                  onChange={e => setPesona({...pesona, hashtag: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Judul Utama</label>
                <input 
                  type="text" 
                  value={pesona.title_main}
                  onChange={e => setPesona({...pesona, title_main: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Judul Aksen (Emas)</label>
              <input 
                type="text" 
                value={pesona.title_gold}
                onChange={e => setPesona({...pesona, title_gold: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Paragraf 1</label>
              <textarea 
                value={pesona.description1}
                onChange={e => setPesona({...pesona, description1: e.target.value})}
                className="w-full h-24 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Paragraf 2</label>
              <textarea 
                value={pesona.description2}
                onChange={e => setPesona({...pesona, description2: e.target.value})}
                className="w-full h-24 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
              />
            </div>
            
            {/* Features Management */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3 flex justify-between items-center">
                Daftar Unggulan
                <button 
                  onClick={() => setPesona({...pesona, features: [...pesona.features, 'Item Baru']})}
                  className="text-kulla-emerald-700 hover:text-kulla-emerald-900 flex items-center gap-1 text-xs font-black"
                >
                  <Plus size={14} /> TAMBAH
                </button>
              </label>
              <div className="space-y-2">
                {pesona.features.map((feat: string, idx: number) => (
                  <div key={idx} className="flex gap-2">
                    <input 
                      type="text" 
                      value={feat}
                      onChange={e => {
                        const newFeats = [...pesona.features]
                        newFeats[idx] = e.target.value
                        setPesona({...pesona, features: newFeats})
                      }}
                      className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none"
                    />
                    <button 
                      onClick={() => {
                        const newFeats = pesona.features.filter((_: string, i: number) => i !== idx)
                        setPesona({...pesona, features: newFeats})
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <label className="block text-sm font-bold text-gray-700">Grid Gambar (Upload Gambar)</label>
            <div className="grid grid-cols-2 gap-6">
              {[0, 1, 2, 3].map((idx) => {
                const img = pesona.images ? pesona.images[idx] : ''
                return (
                  <div key={idx} className="space-y-2">
                    <div 
                      onClick={() => handleUploadImage('pesona', 'images', idx)}
                      onDragOver={(e) => handleDragOver(e, `pesona-${idx}`)}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, 'pesona', 'images', idx)}
                      className={`relative aspect-square rounded-xl border-2 border-dashed flex items-center justify-center cursor-pointer transition overflow-hidden group
                        ${draggingField === `pesona-${idx}` ? 'border-kulla-emerald-500 bg-kulla-emerald-50 scale-[1.02]' : 'border-gray-300 bg-gray-100 hover:bg-gray-200'}`}
                    >
                      {img ? (
                        <>
                          <Image src={img} alt="Preview" fill className="object-cover" />
                          <button 
                            onClick={async (e) => { 
                              e.preventDefault();
                              e.stopPropagation(); 
                              const result = await Swal.fire({
                                title: 'Hapus Gambar?',
                                text: 'Gambar akan dihapus dari tampilan. Jangan lupa klik Simpan Perubahan.',
                                icon: 'warning',
                                showCancelButton: true,
                                confirmButtonColor: '#ef4444',
                                cancelButtonColor: '#6b7280',
                                confirmButtonText: 'Ya, Hapus!'
                              });
                              if (result.isConfirmed) {
                                const newImages = [...(pesona.images || [])];
                                newImages[idx] = '';
                                setPesona({ ...pesona, images: newImages });
                              }
                            }}
                            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full shadow-lg z-20 hover:bg-red-600 transition-colors"
                            title="Hapus Gambar"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      ) : (
                        <div className="flex flex-col items-center">
                          <ImageIcon size={24} className={draggingField === `pesona-${idx}` ? "text-kulla-emerald-500" : "text-gray-400"} />
                          {draggingField === `pesona-${idx}` && <span className="text-[10px] font-bold text-kulla-emerald-600 mt-2">Lepaskan Gambar</span>}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION: WA GROUP SECTION */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">3. Promosi (WhatsApp Section)</h2>
          <button 
            onClick={() => handleSaveSingle('whatsapp_group_section', waGroup, 'Promosi WhatsApp')}
            disabled={isSaving}
            className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-kulla-emerald-900 transition disabled:opacity-50"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            Simpan Perubahan
          </button>
        </div>
        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Teks Hitam 1</label>
              <input 
                type="text" 
                value={waGroup.title_line1_black}
                onChange={e => setWaGroup({...waGroup, title_line1_black: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Teks Emas 1</label>
              <input 
                type="text" 
                value={waGroup.title_line1_gold}
                onChange={e => setWaGroup({...waGroup, title_line1_gold: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Teks Emas 2</label>
              <input 
                type="text" 
                value={waGroup.title_line2_gold}
                onChange={e => setWaGroup({...waGroup, title_line2_gold: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Teks Hitam 2</label>
              <input 
                type="text" 
                value={waGroup.title_line3_black}
                onChange={e => setWaGroup({...waGroup, title_line3_black: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi</label>
              <textarea 
                value={waGroup.description}
                onChange={e => setWaGroup({...waGroup, description: e.target.value})}
                className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
              />
            </div>
          </div>

          <div className="space-y-6">
            <label className="block text-sm font-bold text-gray-700">Gambar Promosi (Upload Gambar)</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {['img_left', 'img_right'].map((field) => (
                <div key={field} className="space-y-3">
                  <div 
                    onClick={() => handleUploadImage('wagroup', field)}
                    onDragOver={(e) => handleDragOver(e, `wagroup-${field}`)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, 'wagroup', field)}
                    className={`relative aspect-[3/4] rounded-xl border-2 border-dashed flex items-center justify-center cursor-pointer transition overflow-hidden group
                      ${draggingField === `wagroup-${field}` ? 'border-kulla-emerald-500 bg-kulla-emerald-50 scale-[1.02]' : 'border-gray-300 bg-gray-100 hover:bg-gray-200'}`}
                  >
                    {waGroup[field] ? (
                      <>
                        <Image src={waGroup[field]} alt="Preview" fill className="object-cover" />
                        <button 
                          onClick={async (e) => { 
                            e.preventDefault();
                            e.stopPropagation(); 
                            const result = await Swal.fire({
                              title: 'Hapus Gambar?',
                              text: 'Gambar akan dihapus dari tampilan. Jangan lupa klik Simpan Perubahan.',
                              icon: 'warning',
                              showCancelButton: true,
                              confirmButtonColor: '#ef4444',
                              cancelButtonColor: '#6b7280',
                              confirmButtonText: 'Ya, Hapus!'
                            });
                            if (result.isConfirmed) {
                              setWaGroup({ ...waGroup, [field]: '' });
                            }
                          }}
                          className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full shadow-lg z-20 hover:bg-red-600 transition-colors"
                          title="Hapus Gambar"
                        >
                          <Trash2 size={16} />
                        </button>
                      </>
                    ) : (
                      <div className="flex flex-col items-center">
                        <ImageIcon size={24} className={draggingField === `wagroup-${field}` ? "text-kulla-emerald-500" : "text-gray-400"} />
                        {draggingField === `wagroup-${field}` && <span className="text-[10px] font-bold text-kulla-emerald-600 mt-2">Lepaskan Gambar</span>}
                      </div>
                    )}
                  </div>
                  <p className="text-[10px] text-center font-bold text-gray-500 uppercase mt-2">{field.split('_')[1]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
