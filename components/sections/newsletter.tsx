'use client'

import Image from 'next/image'

export function NewsletterSection() {
  return (
    <section className="bg-kulla-cream py-14 sm:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Images Side */}
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
              <Image src="/hero_image.png" alt="Pengrajin Kalimantan" fill className="object-cover" />
            </div>
            <div className="relative flex-1 aspect-square rounded-2xl overflow-hidden shadow-lg mt-10">
              <Image src="/product_ring.png" alt="Produk KULLA" fill className="object-cover" />
            </div>
          </div>

          {/* Form Side */}
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-kulla-emerald-900 leading-snug mb-4">
              Dapatkan <span className="text-kulla-gold-600">Penawaran Eksklusif</span><br />Langsung ke Email Anda
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
              Daftar sekarang dan dapatkan notifikasi promo, koleksi terbaru, dan tips memilih oleh-oleh Kalimantan terbaik.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                placeholder="Your Email"
                className="flex-1 px-5 py-3.5 rounded-xl border-2 border-kulla-emerald-800/20 bg-white focus:outline-none focus:border-kulla-emerald-700 text-sm font-medium text-gray-700 placeholder-gray-400 transition-colors"
              />
              <button
                type="submit"
                className="flex-shrink-0 bg-kulla-emerald-800 hover:bg-kulla-emerald-900 text-white font-bold px-7 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 text-sm uppercase tracking-wide"
              >
                SUBSCRIBE
              </button>
            </form>
            <p className="text-gray-400 text-xs mt-3">Tidak ada spam. Bisa unsubscribe kapan saja.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
