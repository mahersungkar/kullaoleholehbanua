'use client'

import Image from 'next/image'
import Link from 'next/link'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { useState, useEffect, useCallback } from 'react'

import { type Banner } from '@/lib/banners'

const FALLBACK_BANNERS: Banner[] = []

export function HeroSection({ initialBanners = [] }: { initialBanners?: Banner[] }) {
  const [waNumber, setWaNumber] = useState('62818123116')
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' }, [
    Autoplay({ delay: 4000, stopOnInteraction: false })
  ])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    setScrollSnaps(emblaApi.scrollSnapList())
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    onSelect()
  }, [emblaApi, onSelect])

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
    <section className="relative w-full mt-[82px] h-auto aspect-[16/9] md:aspect-[21/9] lg:aspect-[2.4/1] min-h-[200px] md:min-h-[380px] max-h-[700px] bg-kulla-emerald-900">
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
                {/* Gradient overlay — bottom-heavy so image shows at top */}
                {hasText(banner) && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-kulla-emerald-900/80 via-transparent to-transparent" />
                  </>
                )}
              </div>

              {/* Content Overlay — pinned to bottom on mobile for image visibility */}
              {(hasText(banner) || hasButtons(banner)) && (
                <div className="relative z-10 h-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end sm:justify-center pb-3 sm:pb-0">

                  {/* Headline Block */}
                  {hasText(banner) && (
                    <div className="mb-2 sm:mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 text-center sm:text-center">
                      {(banner.title1 || banner.title2) && (
                        <h1 className="font-display font-black text-xs min-[360px]:text-sm min-[450px]:text-base sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-[1.15] text-kulla-gold-400 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                          {banner.title1}
                          {banner.title1 && banner.title2 && <br />}
                          {banner.title2 && (
                            <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">{banner.title2}</span>
                          )}
                        </h1>
                      )}
                      {banner.description && (
                        <p className="mt-1 sm:mt-3 lg:mt-4 text-white/90 text-[9px] min-[360px]:text-[10px] min-[450px]:text-xs sm:text-sm lg:text-base font-light max-w-xl mx-auto leading-relaxed drop-shadow-md line-clamp-2 sm:line-clamp-none">
                          {banner.description}
                        </p>
                      )}
                    </div>
                  )}

                  {/* CTA Buttons */}
                  {hasButtons(banner) && (
                    <div className="flex flex-row gap-2 sm:gap-3 justify-center animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
                      <Link
                        href={banner.link!}
                        className="inline-flex items-center justify-center gap-1.5 bg-kulla-gold-500 hover:bg-kulla-gold-400 text-kulla-emerald-900 px-4 min-[400px]:px-5 sm:px-8 py-1.5 min-[400px]:py-2 sm:py-3 rounded-full font-black text-[10px] min-[400px]:text-xs sm:text-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(212,160,23,0.4)]"
                      >
                        {banner.buttonText}
                      </Link>
                      <a
                        href={`https://wa.me/${waNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/40 px-4 min-[400px]:px-5 sm:px-8 py-1.5 min-[400px]:py-2 sm:py-3 rounded-full font-bold text-[10px] min-[400px]:text-xs sm:text-sm transition-all duration-300 hover:-translate-y-1 backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
                      >
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-5 sm:h-5 fill-[#25d366]">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                        </svg>
                        <span className="hidden sm:inline">Chat to Order</span>
                        <span className="sm:hidden">Chat</span>
                      </a>
                    </div>
                  )}

                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Dots */}
      {scrollSnaps.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi && emblaApi.scrollTo(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                selectedIndex === index ? 'w-6 bg-kulla-gold-500' : 'w-1.5 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  )
}
