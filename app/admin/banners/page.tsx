'use client'

import { useState } from 'react'
import { Plus, Edit, Trash2, Power, ArrowLeft, Upload } from 'lucide-react'
import Image from 'next/image'

const MOCK_BANNERS = [
  { id: '1', title1: "DISCOVER KALIMANTAN'S", title2: "FINEST GIFTS", description: "Mahakarya budaya Banua...", image: "/hero_image.png", link_url: "#catalog", button_text: "Jelajahi Katalog", order_index: 1, is_active: true },
  { id: '2', title1: "KERAJINAN TANGAN", title2: "AUTENTIK DAYAK", description: "Koleksi tas rotan...", image: "/product_bag.png", link_url: "/catalog?category=kerajinan", button_text: "Lihat Koleksi", order_index: 2, is_active: true },
]

export default function AdminBannersPage() {
  const [view, setView] = useState<'list' | 'form'>('list')

  if (view === 'form') {
    return (
      <div className="space-y-6 max-w-4xl">
        <button onClick={() => setView('list')} className="flex items-center gap-2 text-gray-500 hover:text-kulla-emerald-900 transition font-medium">
          <ArrowLeft size={18} /> Kembali ke Tabel
        </button>
        
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Detail Banner Baru</h2>
          
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Baris Teks 1</label>
                <input type="text" placeholder="Contoh: KULINER KHAS" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Baris Teks 2</label>
                <input type="text" placeholder="Contoh: KALIMANTAN" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Subteks</label>
              <textarea placeholder="Deskripsi singkat promo atau produk..." className="w-full h-24 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"></textarea>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Upload Gambar Background (100vh) *</label>
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 flex flex-col items-center justify-center text-center hover:bg-gray-50 cursor-pointer transition">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                  <Upload size={24} className="text-kulla-emerald-600" />
                </div>
                <p className="text-gray-900 font-bold mb-1">Klik untuk upload gambar latar</p>
                <p className="text-sm text-gray-500">Format: JPG, PNG. Ukuran ideal: 1920x1080px (Horizontal)</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Teks Tombol Aksi</label>
                <input type="text" placeholder="Contoh: Beli Sekarang" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Tujuan Tautan (URL)</label>
                <input type="text" placeholder="Contoh: /catalog?category=kuliner" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none" />
              </div>
            </div>

            <div className="flex gap-4 pt-6 border-t border-gray-100">
              <button type="button" onClick={() => setView('list')} className="px-8 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition">
                Batal
              </button>
              <button type="button" onClick={() => setView('list')} className="px-8 py-3 bg-kulla-emerald-800 text-white rounded-xl font-bold hover:bg-kulla-emerald-900 transition shadow-lg shadow-kulla-emerald-900/20">
                Simpan Banner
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
          <p className="text-gray-500 mt-1">Upload dan atur gambar *full-screen* slider halaman depan.</p>
        </div>
        <button onClick={() => setView('form')} className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-kulla-emerald-900 transition">
          <Plus size={18} />
          Tambah Banner
        </button>
      </div>

      {/* Tabel */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
              <th className="p-4 font-semibold">Preview Latar Depan</th>
              <th className="p-4 font-semibold">Tombol & Tautan</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_BANNERS.map((banner) => (
              <tr key={banner.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-32 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm border border-gray-200">
                      <Image src={banner.image} alt={banner.title1} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{banner.title1}</p>
                      <p className="text-xs text-gray-500">{banner.title2}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <p className="font-bold text-kulla-emerald-900 text-sm">{banner.button_text}</p>
                  <p className="text-xs text-blue-500">{banner.link_url}</p>
                </td>
                <td className="p-4">
                  <button className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    banner.is_active ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}>
                    <Power size={12} />
                    {banner.is_active ? 'Aktif' : 'Nonaktif'}
                  </button>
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
