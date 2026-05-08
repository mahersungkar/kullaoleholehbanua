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
              <Image src="/images/newsletter_artisan.png" alt="Pengrajin Kalimantan" fill className="object-cover" />
            </div>
            <div className="relative flex-1 aspect-square rounded-2xl overflow-hidden shadow-lg mt-10">
              <Image src="/images/newsletter_product.png" alt="Produk KULLA" fill className="object-cover" />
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

            {/* WhatsApp Group CTA */}
            <div className="mt-10 p-6 bg-white rounded-2xl border border-kulla-emerald-800/10 shadow-sm">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="w-12 h-12 bg-[#25d366]/10 rounded-full flex items-center justify-center text-[#25d366] shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div className="flex-grow">
                  <h4 className="text-kulla-emerald-900 font-bold text-sm mb-1">Gabung Grup WhatsApp Kami</h4>
                  <p className="text-gray-500 text-[13px] leading-snug">Dapatkan info produk terbaru & promo eksklusif setiap harinya!</p>
                </div>
                <a 
                  href="#" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25d366] hover:bg-[#1ebe5d] text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-[#25d366]/20"
                >
                  GABUNG GRUP
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
