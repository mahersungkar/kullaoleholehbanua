'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import type { Product } from '@/lib/products'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
  }

  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow h-full flex flex-col cursor-pointer">
        {/* Image */}
        <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover hover:scale-105 transition-transform"
          />
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow">
          <p className="text-xs font-semibold text-kulla-green mb-1 uppercase">
            {product.category}
          </p>
          <h3 className="font-bold text-sm text-kulla-dark-green line-clamp-2 mb-2">
            {product.name}
          </h3>
          <p className="text-xs text-gray-600 line-clamp-2 flex-grow mb-3">
            {product.description}
          </p>

          {/* Price & Button */}
          <div className="flex justify-between items-center mt-auto">
            <p className="font-black text-lg text-kulla-brown">
              Rp {product.price.toLocaleString('id-ID')}
            </p>
            <button
              onClick={handleAddToCart}
              className="bg-kulla-green hover:bg-kulla-light-green text-white p-2 rounded-lg transition"
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
