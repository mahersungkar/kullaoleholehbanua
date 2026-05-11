'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Check } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { WHATSAPP_NUMBER } from '@/lib/whatsapp'
import type { Product } from '@/lib/products'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isAdded, setIsAdded] = useState(false)
  const { addToCart } = useCart()

  const router = useRouter()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart({
      id: product.id,
      name: product.name,
      price: product.is_promo && product.promo_price ? product.promo_price : product.price,
      image: product.image,
      category: product.category,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const handleCardClick = () => {
    router.push(`/product/${product.id}`)
  }

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Halo KULLA, saya tertarik dengan ${product.name}`)}`

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-300 h-full flex flex-col cursor-pointer hover:-translate-y-2 group"
    >
      {/* Image */}
      <div className="relative w-full aspect-square bg-kulla-cream overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover product-card-img group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {(product.badge || product.is_promo) && (
          <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider z-10 ${
            product.is_promo
              ? 'bg-red-600 text-white shadow-lg'
              : product.badge === 'Terlaris'
                ? 'bg-kulla-gold-500 text-kulla-emerald-900'
                : 'bg-kulla-emerald-800 text-white'
          }`}>
            {product.is_promo ? 'Promo %' : product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <p className="text-[11px] font-semibold text-kulla-emerald-600 mb-1.5 uppercase tracking-wider">
          {product.category}
        </p>
        <h3 className="font-display font-semibold text-base text-kulla-emerald-900 line-clamp-2 mb-2 leading-snug group-hover:text-kulla-gold-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-2 flex-grow mb-4 leading-relaxed">
          {product.description}
        </p>

        {/* Price */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {product.is_promo && product.promo_price ? (
            <>
              <p className="font-display font-bold text-xl text-kulla-gold-600">
                Rp {product.promo_price.toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-gray-400 line-through">
                Rp {product.price.toLocaleString('id-ID')}
              </p>
            </>
          ) : (
            <p className="font-display font-bold text-xl text-kulla-gold-600">
              Rp {product.price.toLocaleString('id-ID')}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={isAdded}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all duration-300 text-sm font-semibold ${
              isAdded 
              ? 'bg-kulla-gold-500 text-kulla-emerald-900 shadow-[0_0_15px_rgba(212,160,23,0.4)]' 
              : 'bg-kulla-emerald-800 hover:bg-kulla-emerald-900 text-white shadow-md'
            }`}
          >
            {isAdded ? <Check size={16} className="animate-in zoom-in duration-300" /> : <ShoppingCart size={16} />}
            <span className="hidden sm:inline">{isAdded ? 'Berhasil!' : 'Keranjang'}</span>
            <span className="sm:hidden">{isAdded ? '✓' : '+'}</span>
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              window.open(whatsappUrl, '_blank');
            }}
            className="flex items-center justify-center w-11 h-11 bg-[#25d366] hover:bg-[#1ebe5d] text-white rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            aria-label="Chat WhatsApp"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
