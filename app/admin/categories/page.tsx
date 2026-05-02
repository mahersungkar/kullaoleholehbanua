'use client'

import { useState } from 'react'
import { Plus, Edit, Trash2, ArrowLeft } from 'lucide-react'

// Dummy Data
const MOCK_CATEGORIES = [
  { id: '1', name: 'Berlian & Aksesoris', slug: 'berlian', count: 3 },
  { id: '2', name: 'Kerajinan', slug: 'kerajinan', count: 4 },
  { id: '3', name: 'Kuliner', slug: 'kuliner', count: 5 },
  { id: '4', name: 'Boneka', slug: 'boneka', count: 2 },
]

export default function AdminCategoriesPage() {
  const [view, setView] = useState<'list' | 'form'>('list')

  if (view === 'form') {
    return (
      <div className="space-y-6 max-w-2xl">
        <button onClick={() => setView('list')} className="flex items-center gap-2 text-gray-500 hover:text-kulla-emerald-900 transition font-medium">
          <ArrowLeft size={18} /> Kembali ke Tabel
        </button>
        
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Detail Kategori Baru</h2>
          
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Nama Kategori *</label>
              <input type="text" placeholder="Contoh: Kerajinan Rotan" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" />
              <p className="text-xs text-gray-500 mt-2">Nama ini akan muncul di menu dropdown Header.</p>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Slug (URL) *</label>
              <div className="flex">
                <span className="inline-flex items-center px-4 rounded-l-xl border border-r-0 border-gray-200 bg-gray-100 text-gray-500 text-sm">
                  kulla.com/catalog?category=
                </span>
                <input type="text" placeholder="kerajinan-rotan" className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-r-xl focus:border-kulla-emerald-500 focus:outline-none" />
              </div>
              <p className="text-xs text-gray-500 mt-2">Gunakan huruf kecil dan strip (-). Hindari spasi.</p>
            </div>

            <div className="flex gap-4 pt-6 border-t border-gray-100">
              <button type="button" onClick={() => setView('list')} className="px-8 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition">
                Batal
              </button>
              <button type="button" onClick={() => setView('list')} className="px-8 py-3 bg-kulla-emerald-800 text-white rounded-xl font-bold hover:bg-kulla-emerald-900 transition shadow-lg shadow-kulla-emerald-900/20">
                Simpan Kategori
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
          <p className="text-gray-500 mt-1">Atur kategori produk yang tampil di dropdown katalog utama.</p>
        </div>
        <button onClick={() => setView('form')} className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-kulla-emerald-900 transition">
          <Plus size={18} />
          Tambah Kategori
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
              <th className="p-4 font-semibold">Nama Kategori</th>
              <th className="p-4 font-semibold">Slug (Parameter URL)</th>
              <th className="p-4 font-semibold">Total Produk Terkait</th>
              <th className="p-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_CATEGORIES.map((cat) => (
              <tr key={cat.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 font-bold text-gray-900">{cat.name}</td>
                <td className="p-4 text-gray-500">?category={cat.slug}</td>
                <td className="p-4">
                  <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold">
                    {cat.count} Produk
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setView('form')} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Edit">
                      <Edit size={16} />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition" title="Hapus">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
