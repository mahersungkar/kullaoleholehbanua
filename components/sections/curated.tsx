'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export function CuratedSection({ content }: { content?: any }) {
  // Fallback to initial design if no content from DB
  const data = content || {
    title1: "TEMUKAN KEUNIKAN KALIMANTAN,",
    title2: "PILIH OLEH-OLEH IMPIANMU",
    description: "Kalimantan cultural style dipadukan dengan estetika modern — temukan koleksi eksklusif yang menggabungkan keindahan tradisional dengan sentuhan masa kini.",
    img_left: "",
    img_right: "",
    img_center: "",
    badge_text: "Pilihan Utama"
  }

  const items = [
    { img: data.img_left, badge: data.badge_left, alt: "Sasirangan" },
    { img: data.img_center, badge: data.badge_center || data.badge_text || "Pilihan Utama", alt: "Permata" },
    { img: data.img_right, badge: data.badge_right, alt: "Anyaman" }
  ]

  const [positions, setPositions] = useState(['left', 'center', 'right'])

  useEffect(() => {
    const interval = setInterval(() => {
      // Auto rotate from right to left (right card moves to center, center to left, left to right)
      setPositions(prev => [prev[2], prev[0], prev[1]])
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const handleCardClick = (index: number) => {
    const currentPosition = positions[index]
    if (currentPosition === 'left') {
      // Move left to center
      setPositions(prev => [prev[1], prev[2], prev[0]])
    } else if (currentPosition === 'right') {
      // Move right to center
      setPositions(prev => [prev[2], prev[0], prev[1]])
    }
  }

  const getCardClasses = (position: string) => {
    switch (position) {
      case 'left':
        return 'absolute left-[2%] sm:left-[10%] bottom-0 w-28 sm:w-52 h-36 sm:h-64 -rotate-6 z-10 border-4 border-white/20 opacity-60 sm:opacity-90 hover:opacity-100 hover:scale-105'
      case 'right':
        return 'absolute right-[2%] sm:right-[10%] bottom-0 w-28 sm:w-52 h-36 sm:h-64 rotate-6 z-10 border-4 border-white/20 opacity-60 sm:opacity-90 hover:opacity-100 hover:scale-105'
      case 'center':
      default:
        return 'absolute left-1/2 -translate-x-1/2 bottom-0 w-36 sm:w-64 h-48 sm:h-80 z-20 border-4 border-kulla-gold-500/50 shadow-[0_20px_60px_rgba(0,0,0,0.5)] scale-100 hover:scale-[1.03]'
    }
  }

  return (
    <section id="koleksi" className="relative overflow-hidden bg-kulla-emerald-900 py-16 sm:py-24">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L100 50 L50 100 L0 50 Z' fill='none' stroke='%23d4a017' stroke-width='1'/%3E%3Cpath d='M50 20 L80 50 L50 80 L20 50 Z' fill='none' stroke='%23d4a017' stroke-width='1'/%3E%3Ccircle cx='50' cy='50' r='5' fill='%23d4a017'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Big Headline */}
        <div className="text-center mb-12">
          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl leading-tight text-gradient-gold">
            {data.title1}
          </h2>
          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl leading-tight text-white mt-2">
            {data.title2}
          </h2>
          <div className="mx-auto mt-5 w-24 h-1 rounded-full bg-gradient-to-r from-transparent via-kulla-gold-500 to-transparent" />
        </div>

        {/* Overlapping Product Images with smooth transition-all */}
        <div className="relative flex justify-center items-end min-h-[240px] sm:min-h-[400px] mb-12">
          {items.map((item, idx) => {
            const position = positions[idx]
            return (
              <div
                key={idx}
                onClick={() => handleCardClick(idx)}
                className={`${getCardClasses(position)} rounded-2xl overflow-hidden transition-all duration-700 ease-in-out bg-kulla-emerald-800 cursor-pointer`}
              >
                {!item.img ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/5">
                    <span className="text-white/30 text-[10px] font-bold uppercase tracking-widest">Kosong</span>
                  </div>
                ) : (
                  <Image src={item.img} alt={item.alt} fill className="object-cover" />
                )}

                {/* Badge Overlay */}
                {item.badge && (
                  <div className={`absolute top-3 left-3 bg-kulla-gold-500 text-kulla-emerald-900 font-black rounded-full uppercase tracking-wider transition-all duration-700
                    ${position === 'center' ? 'text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1' : 'text-[10px] px-2 py-0.5'}`}
                  >
                    {item.badge}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Description & CTA */}
        <div className="text-center max-w-xl mx-auto">
          <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8">
            {data.description}
          </p>
          <Link
            href="#catalog"
            className="inline-flex items-center gap-2 bg-kulla-gold-500 hover:bg-kulla-gold-400 text-kulla-emerald-900 font-black text-base px-10 py-4 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(212,160,23,0.4)]"
          >
            Belanja Sekarang
          </Link>
        </div>
      </div>
    </section>
  )
}
