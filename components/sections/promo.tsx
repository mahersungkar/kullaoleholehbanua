'use client'

import { type Product } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { useState, useEffect } from 'react'

export function PromoSection({ initialProducts = [] }: { initialProducts?: Product[] }) {
  const [waNumber, setWaNumber] = useState('62818123116')
  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'start', dragFree: true }, [
    Autoplay({ delay: 2000, stopOnInteraction: false })
  ])

  useEffect(() => {
    fetch('/api/site-content')
      .then(res => res.json())
      .then(data => {
        if (data['whatsapp-number']) setWaNumber(data['whatsapp-number'])
      })
      .catch(() => {})
  }, [])
  
  const promoProducts = initialProducts.filter(p => p.is_promo)

  return (
    <section id="promo" className="relative overflow-hidden py-16 sm:py-24">
      {/* Rich dark emerald base */}
      <div className="absolute inset-0 bg-kulla-emerald-900" />

      {/* Cultural Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='%23d4a017'%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3Cpath d='M40 0 L45 20 L40 16 L35 20 Z'/%3E%3Cpath d='M40 80 L45 60 L40 64 L35 60 Z'/%3E%3Cpath d='M0 40 L20 45 L16 40 L20 35 Z'/%3E%3Cpath d='M80 40 L60 45 L64 40 L60 35 Z'/%3E%3Cpath d='M14 14 L26 22 L22 26 L14 14Z'/%3E%3Cpath d='M66 14 L54 22 L58 26 L66 14Z'/%3E%3Cpath d='M14 66 L26 58 L22 54 L14 66Z'/%3E%3Cpath d='M66 66 L54 58 L58 54 L66 66Z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Side Gold Borders */}
      <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-b from-kulla-gold-700 via-kulla-gold-500 to-kulla-gold-700" />
      <div className="absolute top-0 bottom-0 right-0 w-2 bg-gradient-to-b from-kulla-gold-700 via-kulla-gold-500 to-kulla-gold-700" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-kulla-gold-500/20 border border-kulla-gold-500/40 text-kulla-gold-400 text-xs font-bold uppercase tracking-[0.2em] px-5 py-2 rounded-full mb-6">
            <span>🔥</span> Promo Spesial
          </div>

          {/* Main Text */}
          <h2 className="font-display font-black text-3xl sm:text-5xl text-kulla-gold-400 leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)] mb-2">
            FESTIVAL BELANJA KALIMANTAN!
          </h2>
          <p className="font-display font-black text-xl sm:text-3xl text-white leading-tight opacity-90">
            DISKON AKHIR BULAN!
          </p>

          {/* Divider */}
          <div className="mx-auto mt-6 w-32 h-0.5 bg-gradient-to-r from-transparent via-kulla-gold-500 to-transparent" />
        </div>

        {promoProducts.length > 0 ? (
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 sm:-ml-6">
              {promoProducts.map((product) => (
                <div key={product.id} className="pl-4 sm:pl-6 flex-[0_0_85%] sm:flex-[0_0_45%] lg:flex-[0_0_25%] min-w-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-white/70 text-base sm:text-lg max-w-xl mx-auto mb-8 italic">
              Nantikan promo menarik lainnya segera!
            </p>
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Halo KULLA, saya ingin info promo terbaru')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-kulla-gold-500 hover:bg-kulla-gold-400 text-kulla-emerald-900 font-black text-base sm:text-lg px-10 py-4 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(212,160,23,0.4)]"
            >
              Cek Promo via WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
