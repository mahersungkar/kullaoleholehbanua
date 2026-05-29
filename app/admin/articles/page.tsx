'use client'

import { useState, useEffect, useRef } from 'react'
import { getArticles, type Article } from '@/lib/articles'
import { Plus, Edit, Trash2, Loader2, ArrowLeft, Upload, X } from 'lucide-react'
import Image from 'next/image'
import { toast } from 'sonner'
import { compressAndConvertToWebP } from '@/lib/image-utils'
import { supabase } from '@/lib/supabase'
import Swal from 'sweetalert2'

export default function AdminArticlesPage() {
  const [view, setView] = useState<'list' | 'form'>('list')
  const [articles, setArticles] = useState<Article[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    image: '',
    author: '',
    date: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const data = await getArticles()
      setArticles(data)
    } catch (error) {
      toast.error('Gagal mengambil data artikel')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (article: Article) => {
    setEditId(article.id)
    setFormData({
      title: article.title,
      slug: article.slug || '',
      excerpt: article.excerpt,
      content: article.content,
      image: article.image,
      author: article.author,
      date: article.date
    })
    setView('form')
  }

  const resetForm = () => {
    setEditId(null)
    setFormData({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      image: '',
      author: '',
      date: new Date().toISOString().split('T')[0]
    })
  }


  const uploadFile = async (file: File) => {
    setIsUploading(true)
    const toastId = toast.loading('Mengoptimalkan & mengunggah gambar...')
    try {
      // KOMPRESI OTOMATIS: Ke WebP & Di bawah 150KB
      const optimizedFile = await compressAndConvertToWebP(file)

      const fileName = `${Math.random()}.${optimizedFile.name.split('.').pop()}`
      const filePath = `articles/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('articles')
        .upload(filePath, optimizedFile)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('articles')
        .getPublicUrl(filePath)

      setFormData({ ...formData, image: publicUrl })
      toast.success('Gambar berhasil diunggah', { id: toastId })
    } catch (error: any) {
      toast.error('Gagal unggah gambar: ' + error.message, { id: toastId })
      console.error(error)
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
    setIsSaving(true)
    try {
      const payload = {
        id: editId,
        ...formData,
        slug: formData.slug || formData.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
      }

      const { data: { session } } = await supabase.auth.getSession()
      const headers: HeadersInit = { 
        'Content-Type': 'application/json',
        ...(session ? { 'Authorization': `Bearer ${session.access_token}` } : {})
      }

      const res = await fetch('/api/articles', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      })

      if (!res.ok) throw new Error('Gagal menyimpan artikel')
      
      await Swal.fire({
        title: 'Berhasil!',
        text: editId ? 'Artikel berhasil diperbarui dan tersinkronisasi.' : 'Artikel baru berhasil ditambahkan.',
        icon: 'success',
        confirmButtonColor: '#059669' // kulla-emerald-600
      })
      
      setView('list')
      resetForm()
      fetchData()
    } catch (error: any) {
      Swal.fire('Gagal!', error.message, 'error')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Hapus Artikel?',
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
      const { data: { session } } = await supabase.auth.getSession()
      const headers: HeadersInit = session ? { 'Authorization': `Bearer ${session.access_token}` } : {}

      const res = await fetch(`/api/articles?id=${id}`, {
        method: 'DELETE',
        headers
      })
      if (!res.ok) throw new Error('Gagal menghapus data')
      
      await Swal.fire({
        title: 'Terhapus!',
        text: 'Artikel telah dihapus secara permanen.',
        icon: 'success',
        confirmButtonColor: '#059669'
      })
      fetchData()
    } catch (error: any) {
      Swal.fire('Gagal!', error.message, 'error')
    }
  }

  if (view === 'form') {
    return (
      <div className="space-y-6 max-w-4xl pb-10">
        <button 
          onClick={() => { setView('list'); resetForm(); }} 
          className="flex items-center gap-2 text-gray-500 hover:text-kulla-emerald-900 transition font-medium"
        >
          <ArrowLeft size={18} /> Kembali ke Tabel
        </button>
        
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">
            {editId ? 'Edit Artikel' : 'Tambah Artikel Baru'}
          </h2>
          
          <form className="space-y-6" onSubmit={handleSave}>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Foto Sampul Artikel *</label>
              
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleUploadImage}
                accept="image/*"
                className="hidden"
              />

              {formData.image ? (
                <div className="relative w-full aspect-video sm:aspect-[2/1] rounded-2xl overflow-hidden group bg-gray-100 border border-gray-200">
                  <Image src={formData.image} alt="Preview" fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-white text-gray-900 px-4 py-2 rounded-xl font-bold text-sm hover:bg-gray-100 transition"
                    >
                      Ganti Gambar
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, image: '' })}
                      className="bg-red-600 text-white p-2 rounded-xl hover:bg-red-700 transition"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300
                    ${isDragging ? 'border-kulla-emerald-500 bg-kulla-emerald-50 scale-[1.02]' : 'border-gray-300 hover:border-kulla-emerald-300 hover:bg-gray-50 bg-white'}
                  `}
                >
                  {isUploading ? (
                    <Loader2 size={32} className="animate-spin text-kulla-emerald-600 mb-4" />
                  ) : (
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors ${isDragging ? 'bg-kulla-emerald-100' : 'bg-emerald-50'}`}>
                      <Upload size={24} className="text-kulla-emerald-600" />
                    </div>
                  )}
                  <p className="text-gray-900 font-bold mb-1">
                    {isUploading ? 'Sedang mengunggah...' : isDragging ? 'Lepaskan gambar di sini' : 'Klik atau Drag & Drop foto sampul'}
                  </p>
                  <p className="text-sm text-gray-500">Format: JPG, PNG. Rekomendasi: 800x400px</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Judul Artikel *</label>
                <input 
                  type="text" 
                  required
                  value={formData.title}
                  onChange={e => {
                    const title = e.target.value;
                    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
                    setFormData({...formData, title, slug});
                  }}
                  placeholder="Contoh: Mengenal Sejarah Kain Sasirangan..." 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Slug (URL) *</label>
                <input 
                  type="text" 
                  required
                  value={formData.slug}
                  onChange={e => setFormData({...formData, slug: e.target.value})}
                  placeholder="mengenal-sejarah-sasirangan" 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none font-mono text-sm" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Penulis (Opsional)</label>
                <input 
                  type="text" 
                  value={formData.author}
                  onChange={e => setFormData({...formData, author: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" 
                  placeholder="Nama penulis..."
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Tanggal Publikasi *</label>
                <input 
                  type="date" 
                  required
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Kutipan Singkat (Excerpt) *</label>
              <textarea 
                required
                value={formData.excerpt}
                onChange={e => setFormData({...formData, excerpt: e.target.value})}
                placeholder="Ringkasan singkat artikel untuk ditampilkan di halaman utama..." 
                className="w-full h-20 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Isi Artikel Lengkap *</label>
              <textarea 
                required
                value={formData.content}
                onChange={e => setFormData({...formData, content: e.target.value})}
                placeholder="Tulis isi artikel lengkap di sini..." 
                className="w-full h-40 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
              ></textarea>
            </div>

            <div className="flex gap-4 pt-6 border-t border-gray-100">
              <button 
                type="button" 
                onClick={() => { setView('list'); resetForm(); }} 
                className="px-8 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition"
              >
                Batal
              </button>
              <button 
                type="submit" 
                disabled={isSaving}
                className="flex items-center gap-2 px-8 py-3 bg-kulla-emerald-800 text-white rounded-xl font-bold hover:bg-kulla-emerald-900 transition shadow-lg shadow-kulla-emerald-900/20 disabled:opacity-50"
              >
                {isSaving && <Loader2 size={18} className="animate-spin" />}
                {isSaving ? 'Menyimpan...' : (editId ? 'Perbarui Artikel' : 'Simpan Artikel')}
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
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Artikel</h1>
          <p className="text-gray-500 mt-1">Kelola konten blog dan cerita Banua.</p>
        </div>
        <button onClick={() => { resetForm(); setView('form'); }} className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-kulla-emerald-900 transition">
          <Plus size={18} />
          Tambah Artikel
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[400px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <Loader2 size={40} className="animate-spin mb-4 text-kulla-emerald-600" />
            <p className="font-medium">Memuat data artikel...</p>
          </div>
        ) : articles.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <p className="font-medium">Belum ada artikel. Silahkan tambah artikel baru.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
                  <th className="p-4 font-semibold">Info Artikel</th>
                  <th className="p-4 font-semibold">Penulis</th>
                  <th className="p-4 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {articles.map((article) => (
                  <tr key={article.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200 shadow-sm">
                          <Image src={article.image} alt={article.title} fill className="object-cover" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm mb-0.5">{article.title}</p>
                          <p className="text-xs text-gray-500 max-w-sm line-clamp-1">{article.excerpt}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-gray-600">
                      <p className="font-semibold text-gray-900">{article.author}</p>
                      <p className="text-xs">{article.date}</p>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleEdit(article)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" 
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(article.id)} 
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition" 
                          title="Hapus"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
