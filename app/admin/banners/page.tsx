'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, useRef } from 'react'
import { Plus, Edit, Trash2, Power, ArrowLeft, Upload, Loader2, X, ImageIcon } from 'lucide-react'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'
import Swal from 'sweetalert2'

interface BannerFormData {
  title1: string
  title2: string
  description: string
  image_url: string
  link_url: string
  button_text: string
  order_index: number
  is_active: boolean
  show_text: boolean
  show_buttons: boolean
}

export default function AdminBannersPage() {
  const [view, setView] = useState<'list' | 'form'>('list')
  const [banners, setBanners] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState<BannerFormData>({
    title1: '',
    title2: '',
    description: '',
    image_url: '',
    link_url: '',
    button_text: '',
    order_index: 0,
    is_active: true,
    show_text: true,
    show_buttons: true
  })

  useEffect(() => {
    fetchBanners()
  }, [])

  const fetchBanners = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/banners', { cache: 'no-store' })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setBanners(data || [])
    } catch {
      toast.error('Gagal mengambil data banner')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (banner: any) => {
    setEditId(banner.id)
    setFormData({
      title1: banner.title1 || '',
      title2: banner.title2 || '',
      description: banner.description || '',
      image_url: banner.image_url || banner.image || '',
      link_url: banner.link_url || banner.link || '',
      button_text: banner.button_text || banner.buttonText || '',
      order_index: banner.order_index || 0,
      is_active: banner.is_active !== false,
      show_text: Boolean(banner.title1 || banner.title2 || banner.description),
      show_buttons: Boolean(banner.button_text || banner.buttonText)
    })
    setView('form')
  }

  const resetForm = () => {
    setEditId(null)
    setFormData({
      title1: '',
      title2: '',
      description: '',
      image_url: '',
      link_url: '',
      button_text: '',
      order_index: 0,
      is_active: true,
      show_text: true,
      show_buttons: true
    })
  }

  const uploadFile = async (file: File) => {
    setIsUploading(true)
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random()}.${fileExt}`
      const filePath = `banners/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('products')
        .getPublicUrl(filePath)

      setFormData({ ...formData, image_url: publicUrl })
      toast.success('Gambar banner berhasil diunggah')
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error'
      toast.error('Gagal unggah: ' + message)
    } finally {
      setIsUploading(false)
    }
  }

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    await uploadFile(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      toast.error('File harus berupa gambar')
      return
    }
    await uploadFile(file)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.image_url) {
      toast.error('Mohon unggah gambar background banner')
      return
    }

    setIsSaving(true)
    try {
      const payload: Record<string, unknown> = {
        id: editId,
        image_url: formData.image_url,
        image: formData.image_url,
        order_index: formData.order_index,
        is_active: formData.is_active,
      }

      if (formData.show_text) {
        payload.title1 = formData.title1
        payload.title2 = formData.title2
        payload.description = formData.description
      } else {
        payload.title1 = ''
        payload.title2 = ''
        payload.description = ''
      }

      if (formData.show_buttons) {
        payload.button_text = formData.button_text
        payload.buttonText = formData.button_text
        payload.link_url = formData.link_url
        payload.link = formData.link_url
      } else {
        payload.button_text = ''
        payload.buttonText = ''
        payload.link_url = ''
        payload.link = ''
      }

      const res = await fetch('/api/banners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!res.ok) throw new Error('Gagal menyimpan ke Mock DB')

      await Swal.fire({
        title: 'Berhasil!',
        text: editId ? 'Banner berhasil diperbarui dan tersinkronisasi.' : 'Banner baru berhasil ditambahkan.',
        icon: 'success',
        confirmButtonColor: '#059669' // kulla-emerald-600
      })
      
      setView('list')
      resetForm()
      fetchBanners()
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error'
      Swal.fire('Gagal!', message, 'error')
    } finally {
      setIsSaving(false)
    }
  }

  const toggleStatus = async (banner: any) => {
    try {
      const res = await fetch('/api/banners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...banner, is_active: !banner.is_active })
      })
      if (!res.ok) throw new Error()
      fetchBanners()
    } catch {
      toast.error('Gagal mengubah status')
    }
  }

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Hapus Banner?',
      text: "Data yang dihapus tidak bisa dikembalikan!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal'
    })

    if (!result.isConfirmed) return
    
    try {
      const res = await fetch(`/api/banners?id=${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error()
      
      await Swal.fire({
        title: 'Terhapus!',
        text: 'Banner telah dihapus secara permanen.',
        icon: 'success',
        confirmButtonColor: '#059669'
      })
      fetchBanners()
    } catch {
      Swal.fire('Gagal!', 'Gagal menghapus banner', 'error')
    }
  }

  if (view === 'form') {
    return (
      <div className="space-y-6 max-w-4xl pb-10">
        <button onClick={() => { setView('list'); resetForm(); }} className="flex items-center gap-2 text-gray-500 hover:text-kulla-emerald-900 transition font-medium">
          <ArrowLeft size={18} /> Kembali ke Tabel
        </button>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">
            {editId ? 'Edit Banner' : 'Detail Banner Baru'}
          </h2>

          <form className="space-y-6" onSubmit={handleSave}>
            {/* Image Upload - Required */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Upload Gambar Background (Full Screen) *</label>
              <input type="file" ref={fileInputRef} onChange={handleUploadImage} className="hidden" accept="image/*" />

              {formData.image_url ? (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden group border border-gray-200">
                  <Image src={formData.image_url} alt="Preview" fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="bg-white text-gray-900 px-4 py-2 rounded-xl font-bold text-sm">Ganti</button>
                    <button type="button" onClick={() => setFormData({...formData, image_url: ''})} className="bg-red-600 text-white p-2 rounded-xl"><X size={20} /></button>
                  </div>
                </div>
              ) : (
                <div 
                  onClick={() => fileInputRef.current?.click()} 
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300
                    ${isDragging ? 'border-kulla-emerald-500 bg-kulla-emerald-50 scale-[1.02]' : 'border-gray-300 hover:border-kulla-emerald-300 hover:bg-gray-50 bg-white'}`}
                >
                  {isUploading ? <Loader2 size={32} className="animate-spin text-kulla-emerald-600 mb-4" /> : (
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors ${isDragging ? 'bg-kulla-emerald-100' : 'bg-emerald-50'}`}>
                      <Upload size={24} className="text-kulla-emerald-600" />
                    </div>
                  )}
                  <p className="text-gray-900 font-bold mb-1">
                    {isUploading ? 'Sedang mengunggah...' : isDragging ? 'Lepaskan gambar di sini' : 'Klik atau Drag & Drop gambar latar'}
                  </p>
                  <p className="text-sm text-gray-500">Format: JPG, PNG. Ukuran ideal: 1920x1080px</p>
                </div>
              )}
            </div>

            {/* Toggle: Show Text */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-200">
              <div>
                <p className="font-bold text-gray-800 text-sm">Tampilkan Teks Overlay</p>
                <p className="text-xs text-gray-500 mt-0.5">Judul dan deskripsi di atas gambar (opsional)</p>
              </div>
              <button
                type="button"
                onClick={() => setFormData({...formData, show_text: !formData.show_text})}
                className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${formData.show_text ? 'bg-kulla-emerald-700' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-200 ${formData.show_text ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Text Fields - Collapsible */}
            {formData.show_text && (
              <div className="space-y-4 p-5 bg-blue-50/50 rounded-2xl border border-blue-100 animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Baris Teks 1 (Emas)</label>
                    <input
                      type="text"
                      value={formData.title1}
                      onChange={e => setFormData({...formData, title1: e.target.value})}
                      placeholder="Contoh: KULINER KHAS"
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Baris Teks 2 (Putih)</label>
                    <input
                      type="text"
                      value={formData.title2}
                      onChange={e => setFormData({...formData, title2: e.target.value})}
                      placeholder="Contoh: KALIMANTAN"
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Subteks</label>
                  <textarea
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    placeholder="Deskripsi singkat promo atau produk..."
                    className="w-full h-24 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
                  />
                </div>
              </div>
            )}

            {/* Toggle: Show Buttons */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-200">
              <div>
                <p className="font-bold text-gray-800 text-sm">Tampilkan Tombol Aksi</p>
                <p className="text-xs text-gray-500 mt-0.5">Tombol &quot;Belanja Sekarang&quot; dan &quot;Chat to Order&quot; (opsional)</p>
              </div>
              <button
                type="button"
                onClick={() => setFormData({...formData, show_buttons: !formData.show_buttons})}
                className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${formData.show_buttons ? 'bg-kulla-emerald-700' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-200 ${formData.show_buttons ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Button Fields - Collapsible */}
            {formData.show_buttons && (
              <div className="space-y-4 p-5 bg-amber-50/50 rounded-2xl border border-amber-100 animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Teks Tombol Aksi</label>
                    <input
                      type="text"
                      value={formData.button_text}
                      onChange={e => setFormData({...formData, button_text: e.target.value})}
                      placeholder="Contoh: Beli Sekarang"
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Tujuan Tautan (URL)</label>
                    <input
                      type="text"
                      value={formData.link_url}
                      onChange={e => setFormData({...formData, link_url: e.target.value})}
                      placeholder="Contoh: /catalog?category=kuliner"
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-4 pt-6 border-t border-gray-100">
              <button type="button" onClick={() => { setView('list'); resetForm(); }} className="px-8 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition">
                Batal
              </button>
              <button
                type="submit"
                disabled={isSaving || isUploading}
                className="flex items-center gap-2 px-8 py-3 bg-kulla-emerald-800 text-white rounded-xl font-bold hover:bg-kulla-emerald-900 transition shadow-lg shadow-kulla-emerald-900/20 disabled:opacity-50"
              >
                {isSaving && <Loader2 size={18} className="animate-spin" />}
                {isSaving ? 'Menyimpan...' : 'Simpan Banner'}
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Banner</h1>
          <p className="text-gray-500 mt-1">Atur gambar slider hero. Teks dan tombol bersifat opsional.</p>
        </div>
        <button onClick={() => { resetForm(); setView('form'); }} className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-kulla-emerald-900 transition">
          <Plus size={18} />
          Tambah Banner
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[400px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <Loader2 size={40} className="animate-spin mb-4 text-kulla-emerald-600" />
            <p className="font-medium">Memuat banner...</p>
          </div>
        ) : banners.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <ImageIcon size={48} className="mb-4" />
            <p className="font-medium text-gray-600">Belum ada banner</p>
            <p className="text-sm">Klik &quot;Tambah Banner&quot; untuk menambahkan slider hero.</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
                <th className="p-4 font-semibold">Preview</th>
                <th className="p-4 font-semibold">Konten</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {banners.map((banner) => (
                <tr key={banner.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="relative w-36 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm border border-gray-200">
                      <Image src={banner.image_url || banner.image || '/placeholder.jpg'} alt={banner.title1 || 'Banner'} fill className="object-cover" />
                    </div>
                  </td>
                  <td className="p-4">
                    {(banner.title1 || banner.title2) ? (
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{banner.title1}</p>
                        <p className="text-xs text-gray-500">{banner.title2}</p>
                        {(banner.button_text || banner.buttonText) && (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full">
                            {banner.button_text || banner.buttonText}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400 italic">Gambar saja (tanpa teks)</span>
                    )}
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleStatus(banner)}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                        banner.is_active !== false ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                    >
                      <Power size={12} />
                      {banner.is_active !== false ? 'Aktif' : 'Nonaktif'}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(banner)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Edit">
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDelete(banner.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition" title="Hapus">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
