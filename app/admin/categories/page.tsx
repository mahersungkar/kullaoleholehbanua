'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, ArrowLeft, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'
import Swal from 'sweetalert2'

interface Category {
  id: string;
  name: string;
  slug: string;
  created_at?: string;
}

export default function AdminCategoriesPage() {
  const [view, setView] = useState<'list' | 'form'>('list')
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    name: '',
    slug: ''
  })

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    setIsLoading(true)
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')
      if (error) throw error
      setCategories(data || [])
    } catch (error: any) {
      toast.error('Gagal mengambil kategori')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (cat: Category) => {
    setEditId(cat.id)
    setFormData({ name: cat.name, slug: cat.slug })
    setView('form')
  }

  const resetForm = () => {
    setEditId(null)
    setFormData({ name: '', slug: '' })
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    try {
      if (editId) {
        const { error } = await supabase
          .from('categories')
          .update(formData)
          .eq('id', editId)
        if (error) throw error
      } else {
        const { error } = await supabase
          .from('categories')
          .insert([formData])
        if (error) throw error
      }
      
      await Swal.fire({
        title: 'Berhasil!',
        text: editId ? 'Kategori berhasil diperbarui dan tersinkronisasi.' : 'Kategori baru berhasil ditambahkan.',
        icon: 'success',
        confirmButtonColor: '#059669' // kulla-emerald-600
      })
      
      setView('list')
      resetForm()
      fetchCategories()
    } catch (error: any) {
      Swal.fire('Gagal!', error.message, 'error')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Hapus Kategori?',
      text: "Produk terkait mungkin akan kehilangan kategori. Data yang dihapus tidak bisa dikembalikan!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal'
    })

    if (!result.isConfirmed) return
    
    try {
      const { error } = await supabase.from('categories').delete().eq('id', id)
      if (error) throw error
      
      await Swal.fire({
        title: 'Terhapus!',
        text: 'Kategori telah dihapus secara permanen.',
        icon: 'success',
        confirmButtonColor: '#059669'
      })
      
      fetchCategories()
    } catch (error: any) {
      Swal.fire('Gagal!', error.message, 'error')
    }
  }

  if (view === 'form') {
    return (
      <div className="space-y-6 max-w-2xl">
        <button onClick={() => { setView('list'); resetForm(); }} className="flex items-center gap-2 text-gray-500 hover:text-kulla-emerald-900 transition font-medium">
          <ArrowLeft size={18} /> Kembali ke Tabel
        </button>
        
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">
            {editId ? 'Edit Kategori' : 'Detail Kategori Baru'}
          </h2>
          
          <form className="space-y-6" onSubmit={handleSave}>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Nama Kategori *</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={e => {
                  const name = e.target.value
                  const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
                  setFormData({...formData, name, slug: editId ? formData.slug : slug})
                }}
                placeholder="Contoh: Kerajinan Rotan" 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" 
              />
              <p className="text-xs text-gray-500 mt-2">Nama ini akan muncul di menu dropdown Header.</p>
            </div>


            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Slug (URL) *</label>
              <div className="flex">
                <span className="inline-flex items-center px-4 rounded-l-xl border border-r-0 border-gray-200 bg-gray-100 text-gray-500 text-sm">
                  /catalog?category=
                </span>
                <input 
                  type="text" 
                  required
                  value={formData.slug}
                  onChange={e => setFormData({...formData, slug: e.target.value})}
                  placeholder="kerajinan-rotan" 
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-r-xl focus:border-kulla-emerald-500 focus:outline-none" 
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Gunakan huruf kecil dan strip (-). Hindari spasi.</p>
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
                {isSaving ? 'Menyimpan...' : 'Simpan Kategori'}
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
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Kategori</h1>
          <p className="text-gray-500 mt-1">Atur kategori produk secara real-time.</p>
        </div>
        <button onClick={() => { resetForm(); setView('form'); }} className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-kulla-emerald-900 transition">
          <Plus size={18} />
          Tambah Kategori
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[300px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <Loader2 size={40} className="animate-spin mb-4 text-kulla-emerald-600" />
            <p className="font-medium">Memuat kategori...</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
                <th className="p-4 font-semibold">Nama Kategori</th>
                <th className="p-4 font-semibold">Slug (Parameter URL)</th>
                <th className="p-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold text-gray-900">{cat.name}</td>
                  <td className="p-4 text-gray-500">?category={cat.slug}</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(cat)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Edit">
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDelete(cat.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition" title="Hapus">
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

