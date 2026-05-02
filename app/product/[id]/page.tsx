'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { useCart } from '@/context/cart-context'
import { PRODUCTS, getProductById } from '@/lib/products'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ShoppingCart, ChevronLeft } from 'lucide-react'

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default function ProductDetailPage({ params }: PageProps) {
  const [paramsResolved, setParamsResolved] = useState(false)
  const [resolvedId, setResolvedId] = useState('')
  const { addToCart } = useCart()

  // Resolve params
  if (!paramsResolved) {
    params.then((p) => {
      setResolvedId(p.id)
      setParamsResolved(true)
    })
    return null
  }

  const product = getProductById(resolvedId)

  if (!product) {
    return (
      <main className="min-h-screen bg-kulla-off-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-kulla-dark-green mb-4">Produk Tidak Ditemukan</h1>
          <Link
            href="/"
            className="inline-block bg-kulla-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-kulla-dark-green transition"
          >
            Kembali ke Katalog
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4)

  return (
    <main className="min-h-screen bg-kulla-off-white">
      <Header />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Link
          href="/"
          className="flex items-center gap-1 text-kulla-green hover:text-kulla-dark-green font-semibold transition"
        >
          <ChevronLeft size={18} />
          Kembali
        </Link>
      </div>

      {/* Product Detail */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Image */}
          <div className="flex items-center justify-center">
            <div className="relative w-full aspect-square bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold text-kulla-green uppercase mb-2">
              {product.category}
            </p>
            <h1 className="font-black text-4xl sm:text-5xl text-kulla-dark-green mb-4 leading-tight">
              {product.name}
            </h1>
            
            <p className="text-gray-700 text-lg mb-6">
              {product.description}
            </p>

            <div className="bg-kulla-cream rounded-lg p-6 mb-6">
              <p className="text-sm text-gray-600 mb-2">Harga</p>
              <p className="font-black text-5xl text-kulla-brown">
                Rp {product.price.toLocaleString('id-ID')}
              </p>
            </div>

            <p className="text-gray-700 mb-8 leading-relaxed">
              <span className="font-bold text-kulla-dark-green">Detail Produk:</span> {product.details}
            </p>

            <button
              onClick={() => addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                category: product.category,
              })}
              className="bg-kulla-green hover:bg-kulla-light-green text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-3 transition mb-4"
            >
              <ShoppingCart size={20} />
              Tambah ke Keranjang
            </button>

            <Link
              href="/cart"
              className="bg-kulla-dark-green hover:bg-kulla-green text-white px-8 py-3 rounded-lg font-bold text-lg text-center transition"
            >
              Lihat Keranjang
            </Link>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="mb-8">
            <h2 className="font-black text-4xl text-kulla-dark-green mb-2">
              Produk Lainnya di {product.category}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-kulla-green to-kulla-brown rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
