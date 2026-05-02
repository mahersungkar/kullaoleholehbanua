'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CartItemComponent } from '@/components/cart-item'
import { useCart } from '@/context/cart-context'
import { generateOrderMessage, openWhatsApp } from '@/lib/whatsapp'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'

export default function CartPage() {
  const { items, getTotalPrice, clearCart } = useCart()
  const [customerInfo, setCustomerInfo] = useState({ name: '', phone: '', address: '' })
  const [orderNotes, setOrderNotes] = useState('')

  const total = getTotalPrice()
  const tax = Math.round(total * 0.1)
  const grandTotal = total + tax

  const handleCheckoutWhatsApp = () => {
    if (!customerInfo.name || !customerInfo.phone) {
      alert('Mohon lengkapi nama dan nomor telepon Anda')
      return
    }
    const message = generateOrderMessage(
      items.map((item) => ({ name: item.name, price: item.price, quantity: item.quantity })),
      customerInfo,
      total,
      tax,
      orderNotes
    )
    openWhatsApp(message)
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-kulla-cream">
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <div className="text-6xl mb-6">🛒</div>
          <h1 className="font-display font-bold text-4xl text-kulla-emerald-900 mb-4">Keranjang Kosong</h1>
          <p className="text-gray-500 mb-8 text-lg">Belum ada produk. Yuk jelajahi koleksi KULLA!</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-kulla-emerald-800 hover:bg-kulla-emerald-900 text-white px-8 py-4 rounded-full font-bold transition-all duration-200 hover:-translate-y-0.5"
          >
            <ArrowLeft size={18} />
            Kembali ke Katalog
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const inputClass = "w-full px-4 py-3 border-2 border-kulla-emerald-800/15 rounded-xl bg-white focus:outline-none focus:border-kulla-emerald-700 text-sm text-gray-700 placeholder-gray-400 transition-colors"

  return (
    <main className="min-h-screen bg-kulla-cream">
      <Header />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Page Title */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-1.5 text-kulla-emerald-700 hover:text-kulla-emerald-900 text-sm font-semibold mb-4 transition-colors">
            <ArrowLeft size={16} />
            Lanjut Belanja
          </Link>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-kulla-emerald-900">
            Keranjang Belanja
          </h1>
          <div className="mt-2 w-16 h-1 rounded-full bg-gradient-to-r from-kulla-gold-600 to-kulla-gold-400" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <CartItemComponent key={item.id} item={item} />
              ))}
            </div>
            <button
              onClick={clearCart}
              className="text-red-400 hover:text-red-600 font-semibold text-sm transition-colors"
            >
              Kosongkan Keranjang
            </button>
          </div>

          {/* Checkout Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-6 sticky top-24">
              <h2 className="font-display font-bold text-xl text-kulla-emerald-900 mb-6 pb-4 border-b border-gray-100">
                Ringkasan Pesanan
              </h2>

              {/* Price Summary */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">Rp {total.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>PPN 10%</span>
                  <span className="font-semibold text-gray-800">Rp {tax.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-100">
                  <span className="font-bold text-kulla-emerald-900">Total</span>
                  <span className="font-display font-bold text-xl text-kulla-gold-600">
                    Rp {grandTotal.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              {/* Customer Form */}
              <div className="mb-5 pb-5 border-b border-gray-100">
                <h3 className="font-bold text-sm text-kulla-emerald-900 mb-3 uppercase tracking-wide">Data Pengiriman</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Nama Lengkap *"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    placeholder="Nomor WhatsApp *"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    className={inputClass}
                  />
                  <textarea
                    placeholder="Alamat Pengiriman"
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    className={`${inputClass} resize-none h-20`}
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="mb-6">
                <h3 className="font-bold text-sm text-kulla-emerald-900 mb-3 uppercase tracking-wide">Catatan (Opsional)</h3>
                <textarea
                  placeholder="Tambahkan catatan untuk pesanan Anda"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  className={`${inputClass} resize-none h-20`}
                />
              </div>

              {/* WhatsApp Checkout Button */}
              <button
                onClick={handleCheckoutWhatsApp}
                className="w-full flex items-center justify-center gap-3 bg-[#25d366] hover:bg-[#1ebe5d] text-white py-4 rounded-2xl font-bold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#25d366]/20"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Checkout via WhatsApp
              </button>
              <p className="text-xs text-gray-400 text-center mt-3">
                Tim kami membalas dalam beberapa menit
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
