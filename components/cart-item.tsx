'use client'

import Image from 'next/image'
import { useCart, type CartItem } from '@/context/cart-context'
import { Trash2, Plus, Minus } from 'lucide-react'

interface CartItemComponentProps {
  item: CartItem
}

export function CartItemComponent({ item }: CartItemComponentProps) {
  const { removeFromCart, updateQuantity } = useCart()

  return (
    <div className="flex gap-4 bg-white p-4 rounded-lg border border-gray-200">
      {/* Image */}
      <div className="flex-shrink-0">
        <div className="relative w-24 h-24 bg-gray-200 rounded-lg overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Info */}
      <div className="flex-grow">
        <h3 className="font-bold text-kulla-dark-green mb-1">{item.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{item.category}</p>
        <p className="font-black text-lg text-kulla-brown">
          Rp {item.price.toLocaleString('id-ID')}
        </p>
      </div>

      {/* Quantity & Actions */}
      <div className="flex flex-col items-end gap-3">
        {/* Quantity Controls */}
        <div className="flex items-center gap-2 border border-kulla-green rounded-lg">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="p-1 hover:bg-kulla-cream transition"
            aria-label="Kurangi jumlah"
          >
            <Minus size={18} className="text-kulla-green" />
          </button>
          <span className="w-8 text-center font-bold text-kulla-dark-green">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="p-1 hover:bg-kulla-cream transition"
            aria-label="Tambah jumlah"
          >
            <Plus size={18} className="text-kulla-green" />
          </button>
        </div>

        {/* Subtotal */}
        <p className="text-sm text-gray-600">
          Subtotal: <span className="font-bold text-kulla-brown">
            Rp {(item.price * item.quantity).toLocaleString('id-ID')}
          </span>
        </p>

        {/* Delete Button */}
        <button
          onClick={() => removeFromCart(item.id)}
          className="p-2 hover:bg-red-100 rounded-lg transition text-red-500"
          aria-label="Hapus dari keranjang"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  )
}
