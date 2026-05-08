'use client'

import { useEffect, useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import type { CartItem } from '@/context/cart-context'
import { CheckCircle2, MessageSquare, ChevronRight, ShoppingBag } from 'lucide-react'
import { WHATSAPP_NUMBER } from '@/lib/whatsapp'

export default function OrderSuccessPage() {
  const [orderId, setOrderId] = useState<string | null>(null)
  
  useEffect(() => {
    // Ambil orderId dari localStorage yang disimpan saat checkout
    const id = localStorage.getItem('lastOrderId')
    if (id) setOrderId(id)
  }, [])

  const handleWhatsAppRedirect = () => {
    const cartData = JSON.parse(localStorage.getItem('lastOrderItems') || '[]')
    const total = localStorage.getItem('lastOrderTotal') || '0'
    
    let message = `Halo KULLA, saya ingin mengonfirmasi pesanan saya.\n\n`
    message += `*Order ID:* ${orderId || 'BARU'}\n`
    message += `*Daftar Pesanan:*\n`
    
    cartData.forEach((item: CartItem) => {
      message += `- ${item.name} (${item.quantity}x) - Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n`
    })
    
    message += `\n*Total Pembayaran:* Rp ${parseInt(total).toLocaleString('id-ID')}\n\n`
    message += `Mohon instruksi selanjutnya untuk pembayaran dan pengiriman. Terima kasih!`
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <main className="min-h-screen bg-kulla-cream pt-[72px] flex flex-col">
      <Header />
      
      <div className="flex-grow flex items-center justify-center py-20 px-4">
        <div className="max-w-2xl w-full bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-8 sm:p-12 text-center relative overflow-hidden">
          {/* Background Decorative */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-kulla-gold-600 via-kulla-emerald-800 to-kulla-gold-600" />
          
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-kulla-emerald-100 rounded-full animate-ping opacity-25" />
              <CheckCircle2 size={100} className="text-kulla-emerald-600 relative z-10" />
            </div>
          </div>
          
          <h1 className="font-display font-black text-4xl sm:text-5xl text-kulla-emerald-900 mb-4 tracking-tight">
            Pesanan <span className="text-kulla-gold-600">Diterima!</span>
          </h1>
          <p className="text-gray-500 text-lg mb-8 leading-relaxed">
            Terima kasih telah berbelanja di KULLA. Pesanan Anda telah tercatat dalam sistem kami. Silakan klik tombol di bawah untuk melanjutkan ke WhatsApp dan menyelesaikan pembayaran.
          </p>

          <div className="bg-gray-50 rounded-3xl p-6 mb-10 border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
             <div className="text-left w-full sm:w-auto">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">ID Pesanan Anda</p>
                <p className="text-xl font-mono font-bold text-kulla-emerald-900">{orderId || 'Processing...'}</p>
             </div>
             <div className="w-full sm:w-px h-px sm:h-12 bg-gray-200" />
             <div className="text-right w-full sm:w-auto flex flex-col items-end">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Status</p>
                <span className="px-4 py-1 bg-kulla-gold-500/20 text-kulla-gold-600 rounded-full text-xs font-black uppercase">Menunggu WA</span>
             </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <button
              onClick={handleWhatsAppRedirect}
              className="group flex items-center justify-center gap-4 bg-[#25d366] hover:bg-[#1ebe5d] text-white py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-xl shadow-[#25d366]/30 hover:-translate-y-1"
            >
              <MessageSquare size={24} />
              Konfirmasi via WhatsApp
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <Link
              href="/catalog"
              className="flex items-center justify-center gap-2 text-kulla-emerald-800 hover:text-kulla-emerald-900 font-bold py-3 transition-colors"
            >
              <ShoppingBag size={18} />
              Lanjut Belanja
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  )
}
