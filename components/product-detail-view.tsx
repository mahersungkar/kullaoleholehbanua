'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, ChevronLeft, Check, CircleCheck } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { useState } from 'react'
import { ProductCard } from '@/components/product-card'
import type { Product } from '@/lib/products'

interface ProductDetailViewProps {
  product: Product
  relatedProducts: Product[]
  whatsappNumber: string
  highlights: string[]
}

// Isian kosong / "-" dianggap tidak ada
const hasText = (value?: string | null) => !!value && value.trim() !== '' && value.trim() !== '-'

export function ProductDetailView({ product, relatedProducts, whatsappNumber, highlights }: ProductDetailViewProps) {
  const [isAdded, setIsAdded] = useState(false)
  const { addToCart } = useCart()

  // Foto utama (thumbnail katalog) selalu jadi yang pertama, diikuti foto galeri
  const productImages = Array.from(
    new Set([product.image, ...(product.images || [])].filter(Boolean))
  )
  const [activeIndex, setActiveIndex] = useState(0)

  const handleAddToCart = () => {
    const currentPrice = product.is_promo && product.promo_price ? product.promo_price : product.price
    addToCart({
      id: product.id,
      name: product.name,
      price: currentPrice,
      image: product.image,
      category: product.category,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const currentPrice = product.is_promo && product.promo_price ? product.promo_price : product.price
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Halo KULLA, saya ingin memesan: ${product.name} (Rp ${currentPrice.toLocaleString('id-ID')}). Mohon informasi lebih lanjut.`)}`

  // Spesifikasi dari field "Spesifikasi Detail": baris "Label: Nilai" jadi tabel, sisanya jadi paragraf
  const detailLines = hasText(product.details)
    ? product.details.split(/\r?\n/).map(line => line.trim()).filter(line => line && line !== '-')
    : []
  const specs = [
    { label: 'Kategori', value: product.category },
    ...detailLines
      .filter(line => /^[^:]{1,40}:\s*\S/.test(line))
      .map(line => {
        const [label, ...rest] = line.split(':')
        return { label: label.trim(), value: rest.join(':').trim() }
      }),
  ]
  const detailNotes = detailLines.filter(line => !/^[^:]{1,40}:\s*\S/.test(line))

  return (
    <div className="flex flex-col pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 w-full">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-1.5 text-gray-600 hover:text-kulla-emerald-900 font-medium text-sm transition-colors"
        >
          <ChevronLeft size={16} />
          Kembali ke Katalog
        </Link>
      </div>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 w-full">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-gray-200">
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={productImages[activeIndex] || product.image}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              {productImages.length > 1 && (
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {productImages.map((img, idx) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Lihat foto ${idx + 1}`}
                      className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-gray-50 transition ${
                        activeIndex === idx ? 'border-kulla-emerald-600' : 'border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <Image src={img} alt={`${product.name} ${idx + 1}`} fill className="object-cover" sizes="(max-width: 768px) 25vw, 12vw" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                {product.badge && (
                  <span className="inline-flex items-center rounded-full bg-red-50 text-red-600 border border-red-200 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                    {product.badge}
                  </span>
                )}
                {product.is_promo && (
                  <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                    Promo
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-5">
                {product.name}
              </h1>


              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 mb-5">
                <div className="flex items-end gap-3 flex-wrap">
                  <span className="text-3xl sm:text-4xl font-black text-gray-900">
                    Rp {currentPrice.toLocaleString('id-ID')}
                  </span>
                  {product.is_promo && product.promo_price && (
                    <span className="text-base text-gray-400 line-through">
                      Rp {product.price.toLocaleString('id-ID')}
                    </span>
                  )}
                </div>
              </div>

              {hasText(product.description) && (
                <p className="text-gray-700 leading-relaxed mb-6 whitespace-pre-line">
                  {product.description}
                </p>
              )}

              {highlights.length > 0 && (
                <div className="space-y-3 mb-6 text-sm text-gray-700">
                  {highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CircleCheck size={16} className="text-emerald-600 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              )}

              <div className="mb-6 overflow-hidden rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                  <tbody>
                    {specs.map((spec, idx) => (
                      <tr key={spec.label} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-4 py-3 font-semibold text-gray-700 w-1/3 border-b border-gray-200">{spec.label}</td>
                        <td className="px-4 py-3 text-gray-700 border-b border-gray-200">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {detailNotes.length > 0 && (
                <div className="mb-6 text-sm text-gray-700 leading-relaxed space-y-1">
                  {detailNotes.map((line, idx) => <p key={idx}>{line}</p>)}
                </div>
              )}

              {product.video_url && (
                <a
                  href={product.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mb-6 text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-red-100 text-red-600">▶</span>
                  Lihat video produk
                </a>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isAdded}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-4 font-bold text-sm transition-all ${
                    isAdded ? 'bg-emerald-600 text-white' : 'bg-gray-900 text-white hover:bg-black'
                  }`}
                >
                  {isAdded ? <Check size={18} /> : <ShoppingCart size={18} />}
                  {isAdded ? 'Berhasil Ditambahkan' : 'Tambah ke Keranjang'}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#25d366] text-white py-4 font-bold text-sm hover:bg-[#1ebe5d] transition-all"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 w-full">
          <h2 className="text-2xl font-black text-gray-900 mb-6">Produk Terkait</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
