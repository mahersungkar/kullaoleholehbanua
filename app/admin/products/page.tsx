'use client'

import { useState } from 'react'
import { PRODUCTS } from '@/lib/products'
import { Plus, Edit, Trash2, Search, ArrowLeft, Upload } from 'lucide-react'
import Image from 'next/image'

export default function AdminProductsPage() {
  const [view, setView] = useState<'list' | 'form'>('list')

  if (view === 'form') {
    return (
      <div className="space-y-6 max-w-4xl">
        <button onClick={() => setView('list')} className="flex items-center gap-2 text-gray-500 hover:text-kulla-emerald-900 transition font-medium">
          <ArrowLeft size={18} /> Kembali ke Tabel
        </button>
        
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Detail Produk Baru</h2>
          
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Foto Produk *</label>
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 flex flex-col items-center justify-center text-center hover:bg-gray-50 cursor-pointer transition">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                  <Upload size={24} className="text-kulla-emerald-600" />
                </div>
                <p className="text-gray-900 font-bold mb-1">Klik untuk upload foto produk</p>
                <p className="text-sm text-gray-500">Format: JPG, PNG. Rekomendasi ukuran: 800x800px (1:1)</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Nama Produk *</label>
                <input type="text" placeholder="Contoh: Tas Rotan Motif Dayak" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Harga (Rp) *</label>
                <input type="number" placeholder="Contoh: 150000" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Pilih Kategori *</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none appearance-none">
                  <option value="">Pilih...</option>
                  <option value="1">Berlian & Aksesoris</option>
                  <option value="2">Kerajinan</option>
                  <option value="3">Kuliner</option>
                  <option value="4">Boneka</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Badge Khusus (Opsional)</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none appearance-none">
                  <option value="">Tidak ada badge</option>
                  <option value="Premium">Premium</option>
                  <option value="Terlaris">Terlaris</option>
                  <option value="Baru">Baru</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Singkat *</label>
              <textarea placeholder="Penjelasan singkat tentang produk untuk ditampilkan di kartu..." className="w-full h-20 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"></textarea>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Spesifikasi Detail (Untuk Halaman Produk)</label>
              <textarea placeholder="Bahan, ukuran, garansi, dll..." className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"></textarea>
            </div>

            <div className="flex gap-4 pt-6 border-t border-gray-100">
              <button type="button" onClick={() => setView('list')} className="px-8 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition">
                Batal
              </button>
              <button type="button" onClick={() => setView('list')} className="px-8 py-3 bg-kulla-emerald-800 text-white rounded-xl font-bold hover:bg-kulla-emerald-900 transition shadow-lg shadow-kulla-emerald-900/20">
                Simpan Produk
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
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Produk</h1>
          <p className="text-gray-500 mt-1">Kelola katalog produk (Tambah, Edit, Hapus, Upload Gambar).</p>
        </div>
        <button onClick={() => setView('form')} className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-kulla-emerald-900 transition">
          <Plus size={18} />
          Tambah Produk
        </button>
      </div>

      {/* Controls */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Cari nama produk..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-kulla-emerald-500"
          />
        </div>
        <div className="flex gap-2">
          <select className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-kulla-emerald-500 bg-white">
            <option>Semua Kategori</option>
            <option>Berlian & Aksesoris</option>
            <option>Kerajinan</option>
            <option>Kuliner</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
                <th className="p-4 font-semibold">Foto & Info Produk</th>
                <th className="p-4 font-semibold">Kategori</th>
                <th className="p-4 font-semibold">Harga</th>
                <th className="p-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {PRODUCTS.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200 shadow-sm">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm mb-0.5">{product.name}</p>
                        <p className="text-xs text-gray-500 line-clamp-1 max-w-[200px]">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-bold text-kulla-gold-600">
                    Rp {product.price.toLocaleString('id-ID')}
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
    </div>
  )
}
