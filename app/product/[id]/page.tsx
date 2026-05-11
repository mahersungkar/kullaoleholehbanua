import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductDetailView } from '@/components/product-detail-view'
import { getProductById, getProducts } from '@/lib/products'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Metadata } from 'next'

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const product = await getProductById(id)
  
  if (!product) {
    return { title: 'Produk Tidak Ditemukan | Kulla Oleh-Oleh Banua' }
  }

  return {
    title: `${product.name} | Kulla Oleh-Oleh Banua`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image }],
    },
  }
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params
  
  // Fetch product data on the server
  const product = await getProductById(id)

  if (!product) {
    return (
      <main className="min-h-screen bg-kulla-cream pt-[72px]">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <h1 className="font-display font-bold text-3xl text-kulla-emerald-900 mb-4">Produk Tidak Ditemukan</h1>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 bg-kulla-emerald-800 text-white px-6 py-3 rounded-full font-semibold hover:bg-kulla-emerald-900 transition"
          >
            <ChevronLeft size={18} />
            Kembali ke Katalog
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  // Fetch related products
  const allProducts = await getProducts()
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <main className="min-h-screen bg-kulla-cream pt-[72px]">
      <Header />
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "image": product.image,
            "description": product.description,
            "brand": {
              "@type": "Brand",
              "name": "KULLA"
            },
            "offers": {
              "@type": "Offer",
              "url": `https://kulla.vercel.app/product/${product.id}`,
              "priceCurrency": "IDR",
              "price": product.promo_price || product.price,
              "availability": "https://schema.org/InStock"
            }
          })
        }}
      />
      <ProductDetailView product={product} relatedProducts={relatedProducts} />
      <Footer />
    </main>
  )
}
