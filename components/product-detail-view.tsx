'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, ChevronLeft, Check } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { useState, useEffect } from 'react'
import { ProductCard } from '@/components/product-card'
import { WHATSAPP_NUMBER } from '@/lib/whatsapp'
import type { Product } from '@/lib/products'

interface ProductDetailViewProps {
  product: Product
  relatedProducts: Product[]
}

export function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
  const [isAdded, setIsAdded] = useState(false)
  const { addToCart } = useCart()
  const [selectedImage, setSelectedImage] = useState(product.image)
  const [showStickyBar, setShowStickyBar] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 450)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const productImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image]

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

  const currentPriceForWA = product.is_promo && product.promo_price ? product.promo_price : product.price
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Halo KULLA, saya ingin memesan: ${product.name} (Rp ${currentPriceForWA.toLocaleString('id-ID')}). Mohon informasi lebih lanjut.`)}`

  return (
    <div className="flex flex-col">
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 w-full">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-1.5 text-kulla-emerald-700 hover:text-kulla-emerald-900 font-semibold text-sm transition-colors"
        >
          <ChevronLeft size={16} />
          Kembali ke Katalog
        </Link>
      </div>

      {/* Product Detail */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 w-full">
        <div className="bg-white rounded-3xl shadow-[0_4px_30px_rgba(0,0,0,0.08)] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="flex flex-col">
              <div className="relative aspect-square bg-kulla-warm">
                <Image
                  src={selectedImage}
                  alt={product.name}
                  fill
                  className="object-cover transition-all duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {product.badge && (
                  <span className={`absolute top-5 left-5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider z-10 ${
                    product.badge === 'Terlaris'
                      ? 'bg-kulla-gold-500 text-kulla-emerald-900'
                      : 'bg-kulla-emerald-800 text-white'
                  }`}>
                    {product.badge}
                  </span>
                )}
              </div>
              
              {/* Thumbnails */}
              {productImages.length > 1 && (
                <div className="flex gap-2 p-4 bg-gray-50 overflow-x-auto no-scrollbar">
                  {productImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                        selectedImage === img ? 'border-kulla-gold-500 ring-2 ring-kulla-gold-500/20' : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <Image src={img} alt={`${product.name} ${idx}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-8 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-bold text-kulla-emerald-600 uppercase tracking-widest mb-3">
                {product.category}
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-kulla-emerald-900 leading-tight mb-4">
                {product.name}
              </h1>
              <p className="text-gray-600 leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Price Box */}
              <div className="bg-kulla-warm rounded-2xl p-4 sm:p-5 mb-6 border border-kulla-gold-500/20">
                <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Harga</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <p className="font-display font-black text-3xl sm:text-4xl text-kulla-gold-600">
                    Rp {(product.is_promo && product.promo_price ? product.promo_price : product.price).toLocaleString('id-ID')}
                  </p>
                  {product.is_promo && product.promo_price && (
                    <p className="text-base sm:text-lg text-gray-400 line-through">
                      Rp {product.price.toLocaleString('id-ID')}
                    </p>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="mb-8">
                <p className="text-sm text-gray-500 mb-1.5 font-semibold uppercase tracking-wider">Detail Produk</p>
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{product.details}</p>
              </div>

              {/* Video Link */}
              {product.video_url && (
                <div className="mb-8 p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-red-600 p-2 rounded-lg text-white">
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-red-900">Tonton Video Produk</p>
                      <p className="text-xs text-red-700">Lihat detail produk via YouTube</p>
                    </div>
                  </div>
                  <a
                    href={product.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-red-600 px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:bg-red-50 transition-colors"
                  >
                    Buka Link
                  </a>
                </div>
              )}

              {/* Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isAdded}
                  className={`flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-base transition-all duration-300 shadow-md ${
                    isAdded 
                    ? 'bg-kulla-gold-500 text-kulla-emerald-900 shadow-[0_0_20px_rgba(212,160,23,0.4)]' 
                    : 'bg-kulla-emerald-800 hover:bg-kulla-emerald-900 text-white hover:-translate-y-0.5'
                  }`}
                >
                  {isAdded ? <Check size={20} className="animate-in zoom-in duration-300" /> : <ShoppingCart size={20} />}
                  {isAdded ? 'Berhasil Ditambahkan!' : 'Tambah ke Keranjang'}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25d366] hover:bg-[#1ebe5d] text-white py-4 rounded-2xl font-bold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#25d366]/20"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Pesan via WhatsApp
                </a>

                <Link
                  href="/cart"
                  className="flex items-center justify-center gap-2 border-2 border-kulla-emerald-800 text-kulla-emerald-800 hover:bg-kulla-emerald-800 hover:text-white py-3.5 rounded-2xl font-bold text-sm transition-all duration-200"
                >
                  Lihat Keranjang
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 w-full">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-kulla-emerald-900 mb-2">
            Produk Lainnya
          </h2>
          <div className="w-14 h-1 rounded-full bg-gradient-to-r from-kulla-gold-600 to-kulla-gold-400 mb-7" />
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Bottom CTA Bar on Mobile */}
      <div 
        className={`md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] px-4 py-4 transition-transform duration-500 ease-in-out flex items-center justify-between gap-4 ${
          showStickyBar ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-10 h-10 bg-kulla-cream rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-kulla-emerald-900 truncate leading-tight">{product.name}</h4>
            <p className="font-display font-black text-sm text-kulla-gold-600 mt-0.5">
              Rp {currentPriceForWA.toLocaleString('id-ID')}
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={handleAddToCart}
            disabled={isAdded}
            className={`flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl text-xs font-bold shadow-sm transition-all duration-300 ${
              isAdded 
              ? 'bg-kulla-gold-500 text-kulla-emerald-900 shadow-[0_0_12px_rgba(212,160,23,0.4)]' 
              : 'bg-kulla-emerald-800 text-white'
            }`}
          >
            {isAdded ? <Check size={14} className="animate-in zoom-in duration-300" /> : <ShoppingCart size={14} />}
            {isAdded ? 'Berhasil' : '+ Keranjang'}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 bg-[#25d366] text-white rounded-xl shadow-md"
            aria-label="Pesan via WhatsApp"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
