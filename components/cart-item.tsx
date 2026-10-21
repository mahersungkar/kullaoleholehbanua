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
    <div className="flex gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Image */}
      <div className="flex-shrink-0">
        <div className="relative w-24 h-24 bg-kulla-warm rounded-xl overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
      </div>

      {/* Info */}
      <div className="flex-grow min-w-0">
        <p className="text-[11px] font-semibold text-kulla-emerald-600 uppercase tracking-wider mb-0.5">
          {item.category}
        </p>
        <h3 className="font-display font-semibold text-sm text-kulla-emerald-900 mb-1 truncate">
          {item.name}
        </h3>
        <div className="_priceComponent_1dnvn_14 cart-item-price">
          <p className="font-bold text-base text-kulla-gold-600 _mainPrice_1dnvn_52">
            Rp {item.price.toLocaleString('id-ID')}
          </p>
        </div>
      </div>

      {/* Quantity & Actions */}
      <div className="flex flex-col items-end gap-3 flex-shrink-0">
        {/* Quantity Controls */}
        <div className="flex items-center gap-1 border-2 border-kulla-emerald-800/20 rounded-xl overflow-hidden">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="p-2 hover:bg-kulla-warm transition-colors"
            aria-label="Kurangi jumlah"
          >
            <Minus size={14} className="text-kulla-emerald-800" />
          </button>
          <span className="w-8 text-center font-bold text-sm text-kulla-emerald-900">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="p-2 hover:bg-kulla-warm transition-colors"
            aria-label="Tambah jumlah"
          >
            <Plus size={14} className="text-kulla-emerald-800" />
          </button>
        </div>

        {/* Subtotal */}
        <div className="text-xs text-gray-500 flex items-center gap-1">
          <span>Subtotal:</span>
          <span className="_priceComponent_1dnvn_14 cart-item-price">
            <span className="font-bold text-kulla-gold-600 _mainPrice_1dnvn_52">
              Rp {(item.price * item.quantity).toLocaleString('id-ID')}
            </span>
          </span>
        </div>

        {/* Delete */}
        <button
          onClick={() => removeFromCart(item.id)}
          className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-400 hover:text-red-600"
          aria-label="Hapus dari keranjang"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  )
}
