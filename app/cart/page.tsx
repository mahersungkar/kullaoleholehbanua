'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CartItemComponent } from '@/components/cart-item'
import { useCart } from '@/context/cart-context'
import { generateOrderMessage, openWhatsApp } from '@/lib/whatsapp'
import Link from 'next/link'
import { useState } from 'react'
import { MessageCircle, ArrowLeft } from 'lucide-react'

export default function CartPage() {
  const { items, getTotalPrice, clearCart } = useCart()
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
  })
  const [orderNotes, setOrderNotes] = useState('')

  const total = getTotalPrice()
  const tax = Math.round(total * 0.1) // 10% tax
  const grandTotal = total + tax

  const handleCheckoutWhatsApp = () => {
    if (!customerInfo.name || !customerInfo.phone) {
      alert('Mohon lengkapi nama dan nomor telepon Anda')
      return
    }

    const message = generateOrderMessage(
      items.map((item) => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      customerInfo,
      total,
      tax,
      orderNotes
    )

    openWhatsApp(message)
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-kulla-off-white">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-8">
            <h1 className="font-black text-4xl sm:text-5xl text-kulla-dark-green mb-4">
              Keranjang Kosong
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Anda belum menambahkan produk apapun. Jelajahi katalog kami sekarang!
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-kulla-green text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-kulla-dark-green transition"
            >
              <ArrowLeft size={20} />
              Kembali ke Katalog
            </Link>
          </div>
        </div>

        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-kulla-off-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="font-black text-4xl sm:text-5xl text-kulla-dark-green mb-10">
          Keranjang Belanja
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4 mb-8">
              {items.map((item) => (
                <CartItemComponent key={item.id} item={item} />
              ))}
            </div>

            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-700 font-semibold text-sm"
            >
              Kosongkan Keranjang
            </button>
          </div>

          {/* Checkout Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              {/* Order Summary */}
              <h2 className="font-black text-xl text-kulla-dark-green mb-6 pb-4 border-b border-kulla-green">
                Ringkasan Pesanan
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">Rp {total.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>PPN 10%</span>
                  <span className="font-semibold">Rp {tax.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between border-t border-kulla-green pt-3 text-lg">
                  <span className="font-bold text-kulla-dark-green">Total</span>
                  <span className="font-black text-kulla-brown">
                    Rp {grandTotal.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              {/* Customer Info Form */}
              <div className="mb-6 pb-6 border-b border-kulla-green">
                <h3 className="font-bold text-kulla-dark-green mb-4">Data Pengiriman</h3>
                
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Nama Lengkap"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    className="w-full px-4 py-2 border border-kulla-green rounded-lg focus:outline-none focus:ring-2 focus:ring-kulla-green"
                  />
                  <input
                    type="tel"
                    placeholder="Nomor WhatsApp"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-kulla-green rounded-lg focus:outline-none focus:ring-2 focus:ring-kulla-green"
                  />
                  <textarea
                    placeholder="Alamat Pengiriman"
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    className="w-full px-4 py-2 border border-kulla-green rounded-lg focus:outline-none focus:ring-2 focus:ring-kulla-green resize-none h-20"
                  />
                </div>
              </div>

              {/* Additional Notes */}
              <div className="mb-6">
                <h3 className="font-bold text-kulla-dark-green mb-3">Catatan Pesanan (Opsional)</h3>
                <textarea
                  placeholder="Tambahkan catatan untuk pesanan Anda"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  className="w-full px-4 py-2 border border-kulla-green rounded-lg focus:outline-none focus:ring-2 focus:ring-kulla-green resize-none h-24"
                />
              </div>

              {/* WhatsApp Checkout Button */}
              <button
                onClick={handleCheckoutWhatsApp}
                className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition"
              >
                <MessageCircle size={20} />
                Checkout via WhatsApp
              </button>

              <p className="text-xs text-gray-600 text-center mt-4">
                Tim kami akan membalas pesanan Anda dalam waktu singkat
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
