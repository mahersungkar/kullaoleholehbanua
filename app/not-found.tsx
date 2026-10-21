import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ChevronLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-kulla-cream pt-[72px]">
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-6">🔎</div>
        <h1 className="font-display font-bold text-3xl text-kulla-emerald-900 mb-4">Halaman Tidak Ditemukan</h1>
        <p className="text-gray-600 mb-8">Halaman yang Anda cari tidak tersedia atau mungkin sudah dipindahkan.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-3 rounded-full font-semibold hover:bg-kulla-emerald-900 transition"
        >
          <ChevronLeft size={18} />
          Kembali ke Beranda
        </Link>
      </div>
      <Footer />
    </main>
  )
}
