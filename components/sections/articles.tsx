'use client'

import Link from 'next/link'
import Image from 'next/image'
import { type Article } from '@/lib/articles'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

export function ArticlesSection({ initialArticles = [] }: { initialArticles?: Article[] }) {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'start', dragFree: true }, [
    Autoplay({ delay: 6000, stopOnInteraction: false })
  ])

  if (!initialArticles || initialArticles.length === 0) return null;

  return (
    <section id="articles" className="py-16 sm:py-24 bg-kulla-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-kulla-emerald-900/5 border border-kulla-emerald-800/20 text-kulla-emerald-900 text-xs font-bold uppercase tracking-[0.2em] px-5 py-2 rounded-full mb-4">
              <span className="text-kulla-gold-600">📝</span> Blog & Artikel
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-kulla-emerald-900 leading-tight">
              Cerita & <span className="text-kulla-gold-600">Inspirasi Banua</span>
            </h2>
          </div>
          <Link
            href="/articles"
            className="hidden sm:inline-flex items-center gap-2 border-2 border-kulla-emerald-800 text-kulla-emerald-800 hover:bg-kulla-emerald-800 hover:text-white px-8 py-3 rounded-full font-bold transition-all duration-300"
          >
            Lihat Semua Artikel
          </Link>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-8">
            {initialArticles.map((article) => (
              <div key={article.id} className="pl-8 flex-[0_0_85%] md:flex-[0_0_45%] lg:flex-[0_0_33.333%] min-w-0">
                <article className="h-full group bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image 
                      src={article.image} 
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-4 text-xs font-bold text-gray-500 tracking-wider uppercase mb-4">
                      <span>{article.date}</span>
                      <span className="w-1 h-1 rounded-full bg-kulla-gold-500"></span>
                      <span>{article.author}</span>
                    </div>
                    <h3 className="font-display font-black text-xl sm:text-2xl text-kulla-emerald-900 leading-tight mb-3 group-hover:text-kulla-gold-600 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <Link href={`/articles/${article.id}`} className="inline-flex items-center gap-2 text-kulla-emerald-800 font-bold hover:text-kulla-gold-600 transition-colors uppercase tracking-widest text-sm">
                      Baca Selengkapnya
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 border-2 border-kulla-emerald-800 text-kulla-emerald-800 hover:bg-kulla-emerald-800 hover:text-white px-8 py-3 rounded-full font-bold transition-all duration-300 w-full justify-center"
          >
            Lihat Semua Artikel
          </Link>
        </div>
      </div>
    </section>
  )
}
