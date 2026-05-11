'use client'

import Image from 'next/image'
import Link from 'next/link'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { useState, useEffect } from 'react'

import { type Banner } from '@/lib/banners'

const FALLBACK_BANNERS: Banner[] = []

export function HeroSection({ initialBanners = [] }: { initialBanners?: Banner[] }) {
  const [waNumber, setWaNumber] = useState('62818123116')
  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'center' }, [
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

  const banners = initialBanners.length > 0 ? initialBanners : FALLBACK_BANNERS

  const hasText = (banner: Banner) =>
    Boolean(banner.title1 || banner.title2 || banner.description)

  const hasButtons = (banner: Banner) =>
    Boolean(banner.buttonText && banner.link)

  return (
    <section className="relative w-full mt-[82px] h-[calc(100vh-82px)] min-h-[500px] lg:h-[85vh] bg-kulla-emerald-900">
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full touch-pan-y">
          {banners.map((banner, index) => (
            <div key={banner.id} className="flex-[0_0_100%] min-w-0 relative h-full">

              {/* Full Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={banner.image}
                  alt={banner.title2 || banner.title1 || 'KULLA Banner'}
                  fill
                  priority={index === 0}
                  className="object-cover object-center"
                  sizes="100vw"
                />
                {/* Overlay only when text exists */}
                {hasText(banner) && (
                  <>
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-kulla-emerald-900 via-transparent to-black/40" />
                  </>
                )}
              </div>

              {/* Content Overlay - only render if there's text or buttons */}
              {(hasText(banner) || hasButtons(banner)) && (
                <div className="relative z-10 h-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center">

                  {/* Headline */}
                  {hasText(banner) && (
                    <div className="mb-8 sm:mb-10 px-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                      {(banner.title1 || banner.title2) && (
                        <h1 className="font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-kulla-gold-400 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                          {banner.title1}
                          {banner.title1 && banner.title2 && <br />}
                          {banner.title2 && (
                            <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">{banner.title2}</span>
                          )}
                        </h1>
                      )}
                      {banner.description && (
                        <p className="mt-6 text-white/90 text-base sm:text-xl font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                          {banner.description}
                        </p>
                      )}
                    </div>
                  )}

                  {/* CTA Buttons - only if buttonText exists */}
                  {hasButtons(banner) && (
                    <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
                      <Link
                        href={banner.link!}
                        className="inline-flex items-center justify-center gap-2 bg-kulla-gold-500 hover:bg-kulla-gold-400 text-kulla-emerald-900 px-8 py-3 rounded-full font-black text-sm sm:text-base transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(212,160,23,0.4)]"
                      >
                        {banner.buttonText}
                      </Link>
                      <a
                        href={`https://wa.me/${waNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white border border-white/40 px-8 py-3 rounded-full font-bold text-sm sm:text-base transition-all duration-300 hover:-translate-y-1 backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
                      >
                        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#25d366]">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                        </svg>
                        Chat to Order
                      </a>
                    </div>
                  )}

                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
