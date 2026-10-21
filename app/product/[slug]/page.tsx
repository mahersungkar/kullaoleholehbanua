import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductDetailView } from '@/components/product-detail-view'
import { findProductBySlug, getAllCategories, getProductBySlug, getProducts, productUrl } from '@/lib/products'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Metadata } from 'next'
import { getSiteContent } from '@/lib/site-content'
import { WHATSAPP_NUMBER } from '@/lib/whatsapp'

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)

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
  params: Promise<{ slug: string }>
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params

  const [allProducts, categories, waNumber, highlights] = await Promise.all([
    getProducts(),
    getAllCategories(),
    getSiteContent('whatsapp-number'),
    getSiteContent('product_highlights'),
  ])
  const product = findProductBySlug(allProducts, slug)

  if (!product) {
    return (
      <main className="min-h-screen bg-kulla-cream pt-[72px]">
        <Header initialProducts={allProducts} initialCategories={categories} />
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

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <main className="min-h-screen bg-kulla-cream pt-[72px]">
      <Header initialProducts={allProducts} initialCategories={categories} />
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
              "url": `https://kulla.vercel.app${productUrl(product)}`,
              "priceCurrency": "IDR",
              "price": product.is_promo && product.promo_price ? product.promo_price : product.price,
              "availability": "https://schema.org/InStock"
            }
          })
        }}
      />
      <ProductDetailView
        key={product.id}
        product={product}
        relatedProducts={relatedProducts}
        whatsappNumber={typeof waNumber === 'string' && waNumber ? waNumber : WHATSAPP_NUMBER}
        highlights={Array.isArray(highlights) ? highlights : []}
      />
      <Footer />
    </main>
  )
}
