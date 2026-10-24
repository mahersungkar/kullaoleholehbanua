'use client'

import { useState, useEffect, useMemo } from 'react'
import { ShoppingBag, Calendar, User, MapPin, Loader2, ArrowLeft, Search } from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'

interface Order {
  id: string
  created_at: string
  customer: {
    name: string
    phone: string
    address: string
  }
  items: any[]
  total: number
  status: string
  notes?: string
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchOrders()
  }, [])

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase()
    return orders.filter(o =>
      (statusFilter === 'all' || o.status === statusFilter) &&
      (!q || o.customer.name?.toLowerCase().includes(q) || o.customer.phone?.includes(q) || o.id.toLowerCase().includes(q))
    )
  }, [orders, statusFilter, search])

  const fetchOrders = async () => {
    setIsLoading(true)
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const headers: HeadersInit = session ? { 'Authorization': `Bearer ${session.access_token}` } : {}

      const res = await fetch('/api/orders', { 
        cache: 'no-store',
        headers
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      // API sudah mengurutkan dari pesanan terbaru
      setOrders(data || [])
    } catch {
      toast.error('Gagal mengambil data pesanan')
    } finally {
      setIsLoading(false)
    }
  }

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(session ? { 'Authorization': `Bearer ${session.access_token}` } : {})
      }

      const res = await fetch('/api/orders', {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ id: orderId, status: newStatus })
      })

      if (!res.ok) throw new Error()
      
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
      toast.success('Status pesanan berhasil diperbarui!')
    } catch {
      toast.error('Gagal memperbarui status pesanan')
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-kulla-emerald-800" size={40} />
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black text-kulla-emerald-900 uppercase tracking-tighter">
            Manajemen <span className="text-kulla-gold-600">Pesanan</span>
          </h1>
          <p className="text-gray-500 font-medium">Log pesanan dan history checkout.</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <h2 className="text-xl font-black text-kulla-emerald-900 uppercase tracking-tight flex items-center gap-3">
            <ShoppingBag className="text-kulla-gold-500" /> Semua Pesanan
            <span className="text-sm font-bold text-gray-400">({filteredOrders.length})</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama, no. WA, atau ID..."
                className="w-full sm:w-64 pl-9 pr-4 py-2 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-kulla-emerald-700"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-600 focus:outline-none focus:border-kulla-emerald-700 cursor-pointer"
            >
              <option value="all">Semua Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Diproses</option>
              <option value="completed">Selesai</option>
              <option value="cancelled">Dibatalkan</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div key={order.id} className="group p-5 bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 rounded-3xl transition-all duration-300 flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
                      <Calendar size={20} className="text-kulla-emerald-700" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black text-kulla-gold-600 uppercase tracking-widest">{order.id}</span>
                        <span className="text-[10px] text-gray-400">•</span>
                        <span className="text-xs font-bold text-gray-500">{new Date(order.created_at).toLocaleString('id-ID')}</span>
                      </div>
                      <h4 className="font-bold text-kulla-emerald-900 flex items-center gap-2">
                        <User size={14} className="text-gray-400" /> {order.customer.name}
                      </h4>
                      <div className="flex flex-col gap-1 mt-1">
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <span className="font-bold">WA:</span> {order.customer.phone}
                        </p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin size={12} /> {order.customer.address}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
                    <p className="text-lg font-black text-kulla-emerald-900">
                      Rp {order.total.toLocaleString('id-ID')}
                    </p>
                    <div className="relative">
                      <select 
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border cursor-pointer focus:outline-none transition-all shadow-sm ${
                          order.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100/50' :
                          order.status === 'processing' ? 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100/50' :
                          order.status === 'completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100/50' :
                          'bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100/50'
                        }`}
                      >
                        <option value="pending" className="text-black bg-white font-bold">PENDING</option>
                        <option value="processing" className="text-black bg-white font-bold">DIPROSES</option>
                        <option value="completed" className="text-black bg-white font-bold">SELESAI</option>
                        <option value="cancelled" className="text-black bg-white font-bold">DIBATALKAN</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                {/* Items */}
                <div className="bg-white rounded-2xl p-4 border border-gray-100">
                  <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Item Pesanan:</h5>
                  <ul className="space-y-2">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700 font-medium">{item.product_name || item.name} <span className="text-gray-400">x{item.quantity}</span></span>
                        <span className="text-gray-900 font-bold">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
                      </li>
                    ))}
                  </ul>
                  {order.notes && (
                    <div className="mt-4 p-3 bg-amber-50 text-amber-800 text-sm rounded-xl border border-amber-100">
                      <span className="font-bold block mb-1">Catatan:</span>
                      {order.notes}
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
              <ShoppingBag className="mx-auto text-gray-300 mb-4" size={48} />
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">{orders.length > 0 ? 'Tidak ada pesanan yang cocok' : 'Belum ada pesanan tercatat'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
