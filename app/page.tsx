import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { PRODUCTS, getAllCategories } from '@/lib/products'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  const categories = getAllCategories()

  return (
    <main className="min-h-screen bg-kulla-off-white">
      <Header />

      {/* Hero Section - Bold & Modern */}
      <section className="bg-kulla-dark-green text-white py-24 px-4 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-kulla-green opacity-20 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-kulla-brown opacity-15 rounded-full -ml-36 -mb-36"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <div className="inline-block mb-6">
              <div className="bg-kulla-cream text-kulla-dark-green px-6 py-2 rounded-full font-bold text-sm uppercase tracking-widest">
                ✨ Oleh-Oleh Premium Kalimantan
              </div>
            </div>
            
            <h1 className="font-black text-6xl sm:text-7xl md:text-8xl mb-6 text-balance leading-tight">
              KULLA
            </h1>
            
            <p className="text-xl sm:text-2xl md:text-3xl max-w-3xl mx-auto mb-6 text-kulla-cream font-bold">
              Temukan Harta Karun Kalimantan
            </p>
            
            <p className="text-base sm:text-lg max-w-2xl mx-auto mb-12 text-gray-300 leading-relaxed">
              Dari berlian bersinar hingga kerupuk amplang yang renyah, kopi premium yang nikmat, dan souvenir autentik. Setiap produk adalah cerita kesuksesan Kalimantan.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#catalog"
                className="inline-flex items-center justify-center gap-2 bg-kulla-cream text-kulla-dark-green px-8 py-4 rounded-lg font-black text-lg hover:bg-white transition shadow-lg"
              >
                Jelajahi Katalog <ArrowRight size={20} />
              </Link>
              <Link
                href="/cart"
                className="inline-flex items-center justify-center gap-2 bg-kulla-light-brown text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-kulla-brown transition"
              >
                Lihat Keranjang
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter - Sticky Navigation */}
      <section className="bg-white border-b-2 border-kulla-green sticky top-20 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-3 overflow-x-auto pb-2 sm:pb-0">
            {categories.map((category) => (
              <a
                key={category}
                href={`#${category}`}
                className="px-5 py-2 rounded-full whitespace-nowrap font-bold text-sm bg-kulla-cream text-kulla-dark-green hover:bg-kulla-dark-green hover:text-kulla-cream transition shadow-sm"
              >
                {category}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Product Catalog */}
      <div id="catalog" className="max-w-7xl mx-auto px-4 py-16">
        {categories.map((category) => (
          <section key={category} id={category} className="mb-20 scroll-mt-40">
            <div className="mb-8">
              <h2 className="font-black text-4xl text-kulla-dark-green mb-2">
                {category}
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-kulla-green to-kulla-brown rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PRODUCTS.filter((p) => p.category === category).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* CTA Section - Bold Call to Action */}
      <section className="bg-gradient-to-r from-kulla-brown to-kulla-light-brown text-white py-20 px-4 mb-0 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-32 h-32 bg-white rounded-full"></div>
        </div>
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h3 className="font-black text-4xl sm:text-5xl md:text-6xl mb-6 leading-tight">
            Saatnya Berbelanja
          </h3>
          <p className="text-lg sm:text-xl max-w-xl mx-auto mb-10 text-kulla-cream font-semibold">
            Checkout cepat dan mudah langsung via WhatsApp. Produk berkualitas, harga terjangkau!
          </p>
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 bg-white text-kulla-brown px-10 py-4 rounded-lg font-black text-lg hover:bg-kulla-cream transition shadow-xl"
          >
            Mulai Belanja <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
