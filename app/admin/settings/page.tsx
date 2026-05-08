'use client'

import { useState, useEffect } from 'react'
import { Save, Loader2, Image as ImageIcon, Plus, Trash2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'
import Image from 'next/image'
import type { CuratedSectionContent, PesonaSectionContent } from '@/lib/site-content'
import Swal from 'sweetalert2'

export default function AdminSettingsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [waNumber, setWaNumber] = useState('')
  const [adminName, setAdminName] = useState('Admin Pusat')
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

  const [pesona, setPesona] = useState<PesonaSectionContent>({
    hashtag: '',
    title_main: '',
    title_gold: '',
    description1: '',
    description2: '',
    features: [],
    images: []
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/site-content')
      if (!res.ok) throw new Error('Gagal memuat API')
      const data = await res.json()

      if (data.curated_section) setCurated(data.curated_section)
      if (data.pesona_section) setPesona(data.pesona_section)
      if (data['whatsapp-number']) setWaNumber(data['whatsapp-number'])
      if (data['admin-name']) setAdminName(data['admin-name'])
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : 'Unknown error'
      toast.error('Gagal mengambil pengaturan: ' + msg)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveCurated = async () => {
    setIsSaving(true)
    try {
      const res = await fetch('/api/site-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'curated_section', content: curated })
      })
      if (!res.ok) throw new Error('Gagal ke server')
      
      await Swal.fire({
        title: 'Berhasil!',
        text: 'Bagian Koleksi Utama berhasil diperbarui dan tersinkronisasi.',
        icon: 'success',
        confirmButtonColor: '#059669'
      })
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : 'Unknown error'
      Swal.fire('Gagal!', msg, 'error')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSavePesona = async () => {
    setIsSaving(true)
    try {
      const res = await fetch('/api/site-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'pesona_section', content: pesona })
      })
      if (!res.ok) throw new Error('Gagal ke server')
      
      await Swal.fire({
        title: 'Berhasil!',
        text: 'Bagian Pesona Kalimantan berhasil diperbarui dan tersinkronisasi.',
        icon: 'success',
        confirmButtonColor: '#059669'
      })
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : 'Unknown error'
      Swal.fire('Gagal!', msg, 'error')
    } finally {
      setIsSaving(false)
    }
  }

  const uploadFileToSection = async (file: File, section: 'curated' | 'pesona', field: string, index?: number) => {
    if (!file) return

    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `site/${fileName}`

    try {
      toast.loading('Mengunggah gambar...')
      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('products')
        .getPublicUrl(filePath)

      if (section === 'curated') {
        setCurated({ ...curated, [field]: publicUrl })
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

  const handleUploadImage = async (section: 'curated' | 'pesona', field: string, index?: number) => {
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

  const handleDrop = async (e: React.DragEvent, section: 'curated' | 'pesona', field: string, index?: number) => {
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
    <div className="space-y-12 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Pengaturan Halaman Utama</h1>
        <p className="text-gray-500 mt-1">Kelola narasi dan gambar dummy pada halaman utama.</p>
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
            <button onClick={async () => { setIsSaving(true); try { const res = await fetch('/api/site-content', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: 'admin-name', content: adminName }) }); if (!res.ok) throw new Error(); Swal.fire({title: 'Berhasil!', text: 'Profil admin diperbarui', icon: 'success', confirmButtonColor: '#059669'}); } catch { Swal.fire('Gagal!', 'Gagal menyimpan profil', 'error'); } finally { setIsSaving(false); } }} disabled={isSaving} className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-kulla-emerald-900 transition disabled:opacity-50 w-full justify-center">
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
            <button onClick={async () => { setIsSaving(true); try { const res = await fetch('/api/site-content', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: 'whatsapp-number', content: waNumber }) }); if (!res.ok) throw new Error(); Swal.fire({title: 'Berhasil!', text: 'Nomor WhatsApp diperbarui', icon: 'success', confirmButtonColor: '#059669'}); } catch { Swal.fire('Gagal!', 'Gagal menyimpan nomor WhatsApp', 'error'); } finally { setIsSaving(false); } }} disabled={isSaving} className="flex items-center gap-2 bg-[#25d366] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#1ebe5d] transition disabled:opacity-50 w-full justify-center">
              {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              Simpan Nomor
            </button>
          </div>
        </div>
      </div>

      {/* SECTION: CURATED */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">1. Koleksi Utama (Curated Section)</h2>
          <button 
            onClick={handleSaveCurated}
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
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Teks Badge</label>
              <input 
                type="text" 
                value={curated.badge_text}
                onChange={e => setCurated({...curated, badge_text: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-6">
            <label className="block text-sm font-bold text-gray-700">Gambar Koleksi (Dummy URLs / Upload)</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {['img_left', 'img_center', 'img_right'].map((field) => (
                <div key={field} className="space-y-3">
                  <div 
                    onClick={() => handleUploadImage('curated', field)}
                    onDragOver={(e) => handleDragOver(e, `curated-${field}`)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, 'curated', field)}
                    className={`relative aspect-[3/4] rounded-xl border-2 border-dashed flex items-center justify-center cursor-pointer transition overflow-hidden
                      ${draggingField === `curated-${field}` ? 'border-kulla-emerald-500 bg-kulla-emerald-50 scale-[1.02]' : 'border-gray-300 bg-gray-100 hover:bg-gray-200'}`}
                  >
                    {curated[field] ? (
                      <Image src={curated[field]} alt="Preview" fill className="object-cover" />
                    ) : (
                      <div className="flex flex-col items-center">
                        <ImageIcon size={24} className={draggingField === `curated-${field}` ? "text-kulla-emerald-500" : "text-gray-400"} />
                        {draggingField === `curated-${field}` && <span className="text-[10px] font-bold text-kulla-emerald-600 mt-2">Lepaskan Gambar</span>}
                      </div>
                    )}
                  </div>
                  <input
                    type="text"
                    value={curated[field] || ''}
                    onChange={(e) => setCurated({ ...curated, [field]: e.target.value })}
                    placeholder="Masukkan URL Gambar..."
                    className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-kulla-emerald-500"
                  />
                  <p className="text-[10px] text-center font-bold text-gray-500 uppercase">{field.split('_')[1]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION: PESONA */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">2. Pesona Kalimantan (Story Section)</h2>
          <button 
            onClick={handleSavePesona}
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
            <label className="block text-sm font-bold text-gray-700">Grid Gambar (Dummy URLs / Upload)</label>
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
                      className={`relative aspect-square rounded-xl border-2 border-dashed flex items-center justify-center cursor-pointer transition overflow-hidden
                        ${draggingField === `pesona-${idx}` ? 'border-kulla-emerald-500 bg-kulla-emerald-50 scale-[1.02]' : 'border-gray-300 bg-gray-100 hover:bg-gray-200'}`}
                    >
                      {img ? (
                        <Image src={img} alt="Preview" fill className="object-cover" />
                      ) : (
                        <div className="flex flex-col items-center">
                          <ImageIcon size={24} className={draggingField === `pesona-${idx}` ? "text-kulla-emerald-500" : "text-gray-400"} />
                          {draggingField === `pesona-${idx}` && <span className="text-[10px] font-bold text-kulla-emerald-600 mt-2">Lepaskan Gambar</span>}
                        </div>
                      )}
                    </div>
                    <input
                      type="text"
                      value={img || ''}
                      onChange={(e) => {
                        const newImages = [...(pesona.images || [])]
                        newImages[idx] = e.target.value
                        setPesona({ ...pesona, images: newImages })
                      }}
                      placeholder="Masukkan URL..."
                      className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-kulla-emerald-500"
                    />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
