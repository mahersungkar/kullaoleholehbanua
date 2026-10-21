
'use client'

import React, { useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { productUrl, type Product } from '@/lib/products'

interface BestSellerCarouselProps {
  products: Product[]
  content?: any
}

export function BestSellerCarousel({ products, content }: BestSellerCarouselProps) {
  const bestSellers = products.filter(p => p.is_featured)
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true, 
      align: 'center',
      skipSnaps: false,
    }, 
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  )

  const data = content || {
    title1: "PRODUK TERBAIK KAMI,",
    title2: "BEST SELLER PILIHAN",
    description: "Koleksi produk paling dicari yang telah menjadi favorit pelanggan kami. Kualitas premium dengan sentuhan budaya yang autentik.",
    badge_text: "Best Seller"
  }

  // Fallback if no best sellers marked yet
  const displayProducts = bestSellers.length > 0 ? bestSellers : products.slice(0, 5)

  return (
    <section id="best-seller" className="relative overflow-hidden bg-kulla-emerald-900 py-16 sm:py-24">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L100 50 L50 100 L0 50 Z' fill='none' stroke='%23d4a017' stroke-width='1'/%3E%3Cpath d='M50 20 L80 50 L50 80 L20 50 Z' fill='none' stroke='%23d4a017' stroke-width='1'/%3E%3Ccircle cx='50' cy='50' r='5' fill='%23d4a017'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10">
        {/* Big Headline */}
        <div className="text-center mb-12 px-4">
          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl leading-tight text-gradient-gold uppercase">
            {data.title1}
          </h2>
          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl leading-tight text-white mt-2 uppercase">
            {data.title2}
          </h2>
          <div className="mx-auto mt-5 w-24 h-1 rounded-full bg-gradient-to-r from-transparent via-kulla-gold-500 to-transparent" />
        </div>

        {/* Carousel Container */}
        <div className="embla overflow-hidden cursor-grab active:cursor-grabbing px-4 sm:px-0" ref={emblaRef}>
          <div className="embla__container flex">
            {displayProducts.map((product, index) => (
              <div key={product.id || index} className="embla__slide flex-[0_0_80%] sm:flex-[0_0_40%] lg:flex-[0_0_30%] min-w-0 px-4 py-10">
                <div className="group relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 transition-all duration-500 hover:scale-[1.02] hover:border-kulla-gold-500/50 bg-kulla-emerald-800">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-kulla-emerald-950/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4 bg-kulla-gold-500 text-kulla-emerald-900 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                    {data.badge_text || "Pilihan Utama"}
                  </div>

                  {/* Info */}
                  <div className="absolute bottom-6 left-6 right-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-kulla-gold-400 font-bold text-xs uppercase tracking-widest mb-1">{product.category}</p>
                    <h3 className="text-white font-display font-black text-xl sm:text-2xl leading-tight mb-2">{product.name}</h3>
                    <div className="_priceComponent_1dnvn_14">
                      <p className="text-white/80 font-bold text-lg _mainPrice_1dnvn_52">Rp {product.price.toLocaleString('id-ID')}</p>
                    </div>
                    
                    <Link 
                      href={productUrl(product)}
                      className="mt-4 inline-flex items-center gap-2 text-kulla-gold-500 font-black text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Lihat Detail →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Description & CTA */}
        <div className="text-center max-w-2xl mx-auto px-4 mt-8">
          <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8">
            {data.description}
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 bg-kulla-gold-500 hover:bg-kulla-gold-400 text-kulla-emerald-900 font-black text-base px-10 py-4 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(212,160,23,0.4)]"
          >
            Lihat Semua Produk
          </Link>
        </div>
      </div>

      <style jsx>{`
        .embla__slide {
          perspective: 1000px;
        }
      `}</style>
    </section>
  )
}
