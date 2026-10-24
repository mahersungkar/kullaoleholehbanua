'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { useCart, type CartItem } from '@/context/cart-context'
import { generateOrderMessage, openWhatsApp } from '@/lib/whatsapp'
import Link from 'next/link'
import { useState, useMemo } from 'react'
import { ArrowLeft, Trash2, Plus, Minus, Store, ChevronRight, Loader2, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { productUrl } from '@/lib/products'
import { toast } from 'sonner'

// Nomor HP Indonesia: 08xx / 628xx / +628xx, 9–15 digit
const PHONE_PATTERN = /^(\+?62|0)8\d{7,12}$/

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart } = useCart()
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [customerInfo, setCustomerInfo] = useState({ name: '', phone: '', address: '' })
  const [orderNotes, setOrderNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  // Group items by category
  const groupedItems = useMemo(() => {
    return items.reduce((acc, item) => {
      if (!acc[item.category]) acc[item.category] = []
      acc[item.category].push(item)
      return acc
    }, {} as Record<string, CartItem[]>)
  }, [items])

  // Selection Logic
  const toggleItem = (id: string) => {
    const next = new Set(selectedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelectedIds(next)
  }

  const toggleCategory = (category: string) => {
    const categoryItemIds = groupedItems[category].map(i => i.id)
    const allSelected = categoryItemIds.every(id => selectedIds.has(id))
    
    const next = new Set(selectedIds)
    if (allSelected) {
      categoryItemIds.forEach(id => next.delete(id))
    } else {
      categoryItemIds.forEach(id => next.add(id))
    }
    setSelectedIds(next)
  }

  const toggleAll = () => {
    if (selectedIds.size === items.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(items.map(i => i.id)))
    }
  }

  // Calculation for SELECTED items only
  const selectedItems = items.filter(item => selectedIds.has(item.id))
  const selectedTotal = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const handleCheckoutWhatsApp = async () => {
    if (selectedItems.length === 0) {
      toast.error('Pilih minimal satu produk untuk checkout')
      return
    }
    if (!customerInfo.name.trim() || !customerInfo.phone.trim() || !customerInfo.address.trim()) {
      toast.error('Mohon lengkapi nama, nomor telepon, dan alamat Anda')
      return
    }
    if (!PHONE_PATTERN.test(customerInfo.phone.replace(/[\s-]/g, ''))) {
      toast.error('Nomor WhatsApp tidak valid. Contoh: 081234567890')
      return
    }

    setIsSubmitting(true)
    try {
      // 1. Log order to mock API
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: { ...customerInfo, phone: customerInfo.phone.replace(/[\s-]/g, '') },
          items: selectedItems.map(item => ({ id: item.id, quantity: item.quantity })),
          notes: orderNotes
        })
      })
      
      const data = await response.json()
      
      if (data.success) {
        // 2. Save to localStorage for success page (pakai harga resmi dari server)
        const confirmedItems = data.items.map((item: { product_name: string; price: number; quantity: number }) => ({
          name: item.product_name,
          price: item.price,
          quantity: item.quantity,
        }))
        localStorage.setItem('lastOrderId', data.orderId)
        localStorage.setItem('lastOrderItems', JSON.stringify(confirmedItems))
        localStorage.setItem('lastOrderTotal', String(data.total))
        
        // 3. Clear cart or just selected items
        selectedItems.forEach(item => removeFromCart(item.id))
        
        // 4. Redirect to Success Page
        router.push('/order-success')
      } else if (response.status === 429) {
        toast.error(data.error || 'Terlalu banyak permintaan, coba lagi sebentar.')
      } else {
        throw new Error('Failed to log order')
      }
    } catch (err) {
      console.error(err)
      toast.error('Terjadi kesalahan saat memproses pesanan. Silakan coba lagi.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-kulla-cream pt-[72px]">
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
    <main className="min-h-screen bg-gray-50 flex flex-col pt-[72px]">
      <Header />

      <div className="flex-grow max-w-6xl mx-auto px-4 sm:px-6 py-8 w-full">
        {/* Page Title */}
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-kulla-emerald-900 uppercase tracking-tight">
              Keranjang <span className="text-kulla-gold-600">Saya</span>
            </h1>
            <div className="mt-1 w-12 h-1 rounded-full bg-kulla-gold-500" />
          </div>
          <button 
            onClick={clearCart}
            className="text-xs font-bold text-red-500 hover:text-red-700 transition-colors flex items-center gap-1 uppercase tracking-widest"
          >
            <Trash2 size={14} /> Kosongkan
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Cart Section */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Table Header (Select All) */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
              <input 
                type="checkbox" 
                checked={selectedIds.size === items.length && items.length > 0}
                onChange={toggleAll}
                className="w-5 h-5 rounded border-gray-300 text-kulla-gold-600 focus:ring-kulla-gold-500 cursor-pointer"
              />
              <span className="font-bold text-sm text-kulla-emerald-900 uppercase tracking-widest">Pilih Semua ({items.length})</span>
            </div>

            {/* Grouped Items */}
            {Object.entries(groupedItems).map(([category, catItems]) => {
              const allCatSelected = catItems.every(i => selectedIds.has(i.id))
              // Map to correct slug if possible
              const catSlug = category.toLowerCase() === 'berlian & aksesoris' ? 'berlian' : 
                              category.toLowerCase() === 'souvenir' ? 'kerajinan' :
                              category.toLowerCase() === 'oleh-oleh makanan' ? 'kuliner' : category.toLowerCase()

              return (
                <div key={category} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  {/* Category Header */}
                  <div className="px-5 py-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input 
                        type="checkbox" 
                        checked={allCatSelected}
                        onChange={() => toggleCategory(category)}
                        className="w-5 h-5 rounded border-gray-300 text-kulla-gold-600 focus:ring-kulla-gold-500 cursor-pointer"
                      />
                      <Store size={18} className="text-kulla-emerald-700" />
                      <Link 
                        href={`/catalog?category=${catSlug}`}
                        className="font-black text-sm text-kulla-emerald-900 hover:text-kulla-gold-600 flex items-center gap-1 transition-colors uppercase tracking-wider"
                      >
                        {category} <ChevronRight size={14} className="text-kulla-gold-500" />
                      </Link>
                    </div>
                  </div>

                  {/* Products in Category */}
                  <div className="divide-y divide-gray-50">
                    {catItems.map((item) => (
                      <div key={item.id} className="p-5 flex gap-4 items-center group">
                        {/* Checkbox */}
                        <input 
                          type="checkbox" 
                          checked={selectedIds.has(item.id)}
                          onChange={() => toggleItem(item.id)}
                          className="w-5 h-5 rounded border-gray-300 text-kulla-gold-600 focus:ring-kulla-gold-500 cursor-pointer"
                        />
                        
                        {/* Image */}
                        <Link href={productUrl(item)} className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0 block hover:ring-2 hover:ring-kulla-gold-500 transition-all">
                          <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                        </Link>

                        {/* Info */}
                        <div className="flex-grow min-w-0">
                          <Link href={productUrl(item)}>
                            <h3 className="font-bold text-sm sm:text-base text-kulla-emerald-900 line-clamp-2 leading-tight mb-1 hover:text-kulla-gold-600 transition-colors">
                              {item.name}
                            </h3>
                          </Link>
                          <div className="price-component cart-item-price mb-2">
                            <p className="text-xs text-kulla-gold-600 font-bold main-price">
                              Rp {item.price.toLocaleString('id-ID')}
                            </p>
                          </div>
                          
                          {/* Subtotal Mobile */}
                          <div className="sm:hidden text-xs font-bold text-kulla-emerald-900 flex items-center gap-1">
                            <span>Subtotal:</span>
                            <span className="price-component cart-item-price">
                              <span className="font-bold text-kulla-gold-600 main-price">
                                Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                              </span>
                            </span>
                          </div>
                        </div>

                        {/* Quantity & Delete */}
                        <div className="flex flex-col items-end gap-3">
                          <div className="flex items-center gap-0.5 border border-gray-200 rounded-lg overflow-hidden">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 hover:bg-gray-100 transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 hover:bg-gray-100 transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-300 hover:text-red-500 transition-colors p-1"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Checkout Info Section */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="font-display font-black text-xl text-kulla-emerald-900 uppercase tracking-tight mb-6 flex items-center gap-2">
                Checkout <span className="text-kulla-gold-600">Info</span>
              </h2>

              {/* Customer Data */}
              <div className="space-y-4 mb-6">
                <input
                  type="text"
                  placeholder="Nama Penerima *"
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
                  placeholder="Alamat Lengkap Pengiriman *"
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                  className={`${inputClass} resize-none h-24`}
                />
                <textarea
                  placeholder="Catatan Pesanan (Warna/Ukuran/Dll)"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  className={`${inputClass} resize-none h-20 bg-gray-50 border-dashed`}
                />
              </div>

              {/* Summary */}
              <div className="space-y-3 pt-6 border-t border-gray-100">
                <div className="flex justify-between text-sm text-gray-500 font-medium">
                  <span>Subtotal ({selectedIds.size} barang)</span>
                  <span className="price-component cart-item-price">
                    <span className="main-price">Rp {selectedTotal.toLocaleString('id-ID')}</span>
                  </span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <span className="font-bold text-kulla-emerald-900">Total Harga</span>
                  <div className="price-component cart-total-price">
                    <span className="font-display font-black text-2xl text-kulla-gold-600 main-price">
                      Rp {selectedTotal.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={handleCheckoutWhatsApp}
                disabled={selectedIds.size === 0 || isSubmitting}
                className={`w-full mt-8 flex items-center justify-center gap-3 py-4 rounded-xl font-black text-base transition-all duration-300 shadow-lg ${
                  selectedIds.size > 0 && !isSubmitting
                  ? 'bg-kulla-emerald-800 hover:bg-kulla-emerald-900 text-white hover:-translate-y-1 shadow-kulla-emerald-900/20' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <ShoppingBag className="w-5 h-5" />
                )}
                {isSubmitting ? 'Memproses...' : (selectedIds.size > 0 ? `Beli (${selectedIds.size}) Sekarang` : 'Pilih Produk Dulu')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

