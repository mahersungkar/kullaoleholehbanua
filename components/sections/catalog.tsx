'use client'

import Image from 'next/image'
import Link from 'next/link'
import { type Product } from '@/lib/products'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

const WA_ICON = (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

export function CatalogSection({ initialProducts = [] }: { initialProducts?: Product[] }) {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'start', slidesToScroll: 1 }, [
    Autoplay({ delay: 3500, stopOnInteraction: true })
  ])

  // Menampilkan produk (jika kosong gunakan array kosong atau biarkan initialProducts)
  const products = initialProducts
  const featuredProducts = products.slice(0, 8)


  return (
    <section id="catalog" className="bg-kulla-cream py-14 sm:py-20 scroll-mt-20 overflow-hidden">
      {/* Section Title */}
      <div className="text-center mb-10 px-4">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-kulla-emerald-900 tracking-wide uppercase">
          PRODUK KAMI
        </h2>
        <div className="mx-auto mt-3 w-20 h-1 rounded-full bg-gradient-to-r from-kulla-gold-600 via-kulla-gold-400 to-kulla-gold-600" />
      </div>

      {/* Product Slider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4 py-4">
            {featuredProducts.map((product) => (
              <div key={product.id} className="pl-4 flex-[0_0_85%] sm:flex-[0_0_50%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] min-w-0">
                <article
                  className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 flex flex-col h-full"
                >
                  {/* Image */}
                  <div className="relative aspect-square bg-gray-50 overflow-hidden group">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 33vw, 25vw"
                    />
                    {product.badge && (
                      <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider z-10 ${
                        product.badge === 'Terlaris'
                          ? 'bg-kulla-gold-500 text-kulla-emerald-900'
                          : 'bg-kulla-emerald-800 text-white'
                      }`}>
                        {product.badge}
                      </span>
                    )}
                    {/* WhatsApp Chat Bubble */}
                    <a
                      href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Halo KULLA, saya tertarik dengan ${product.name}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-[#25d366] hover:bg-[#1ebe5d] text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg transition-all duration-200 hover:scale-105 z-10"
                    >
                      {WA_ICON}
                      <span>Chat to order</span>
                    </a>
                  </div>

                  {/* Info */}
                  <div className="p-4 sm:p-5 flex flex-col flex-grow">
                    <h3 className="font-display font-semibold text-base text-kulla-emerald-900 leading-snug mb-1 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="font-bold text-lg text-kulla-gold-600 mb-4">
                      Rp {product.price.toLocaleString('id-ID')}
                    </p>
                    <Link
                      href={`/product/${product.id}`}
                      className="mt-auto block w-full text-center bg-kulla-emerald-800 hover:bg-kulla-emerald-900 text-white py-3 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wide transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                    >
                      TAMBAH KE KERANJANG
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* View All */}
      <div className="text-center mt-8">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 border-2 border-kulla-emerald-800 text-kulla-emerald-800 hover:bg-kulla-emerald-800 hover:text-white px-8 py-3 rounded-full font-bold transition-all duration-300"
        >
          Lihat Semua Produk
        </Link>
      </div>
    </section>
  )
}
