'use client'

import { useState, useEffect } from 'react'
import { Loader2, PlusCircle, ShoppingBag, Package, List, Image as ImageIcon, ExternalLink, Calendar, User, MapPin } from 'lucide-react'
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
}

export default function AdminDashboard() {
  const [stats, setStats] = useState([
    { label: 'Total Produk', value: '0', icon: Package, color: 'text-blue-600', href: '/admin/products' },
    { label: 'Kategori', value: '0', icon: List, color: 'text-purple-600', href: '/admin/categories' },
    { label: 'Banner Aktif', value: '0', icon: ImageIcon, color: 'text-orange-600', href: '/admin/banners' },
    { label: 'Total Pesanan', value: '0', icon: ShoppingBag, color: 'text-green-600', href: '/admin/orders' },
  ])
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchAllData() {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        const headers: HeadersInit = session ? { 'Authorization': `Bearer ${session.access_token}` } : {}

        const [resProducts, resCategories, resBanners, resOrders] = await Promise.all([
          fetch('/api/products', { headers }).then(r => r.json()),
          fetch('/api/categories', { headers }).then(r => r.json()),
          fetch('/api/banners', { headers }).then(r => r.json()),
          fetch('/api/orders', { headers }).then(r => r.json())
        ])

        setStats([
          { label: 'Total Produk', value: (resProducts?.length || 0).toString(), icon: Package, color: 'text-blue-600', href: '/admin/products' },
          { label: 'Kategori', value: (resCategories?.length || 0).toString(), icon: List, color: 'text-purple-600', href: '/admin/categories' },
          { label: 'Banner Aktif', value: (resBanners?.length || 0).toString(), icon: ImageIcon, color: 'text-orange-600', href: '/admin/banners' },
          { label: 'Total Pesanan', value: (resOrders?.length || 0).toString(), icon: ShoppingBag, color: 'text-green-600', href: '/admin/orders' },
        ])

        setOrders(resOrders?.reverse().slice(0, 5) || []) // Get latest 5
      } catch (err) {
        console.error('Failed to fetch admin stats')
      } finally {
        setIsLoading(false)
      }
    }
    fetchAllData()
  }, [])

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
            Dashboard <span className="text-kulla-gold-600">Overview</span>
          </h1>
          <p className="text-gray-500 font-medium">Statistik dan aktivitas terbaru Kulla Oleh-Oleh.</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/products"
            className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-kulla-emerald-900 transition shadow-lg shadow-kulla-emerald-900/20"
          >
            <PlusCircle size={18} /> Produk
          </Link>
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-50 transition"
          >
            <ExternalLink size={18} /> Lihat Web
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Link 
            key={i} 
            href={stat.href}
            className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-5 group hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95"
          >
            <div className={`p-4 rounded-2xl bg-gray-50 group-hover:bg-white transition-colors`}>
              <stat.icon className={`${stat.color}`} size={28} />
            </div>
            <div>
              <h3 className="text-gray-400 text-xs font-black uppercase tracking-widest">{stat.label}</h3>
              <p className="text-3xl font-black text-kulla-emerald-900">{stat.value}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Latest Orders / Order Logs */}
        <div className="lg:col-span-12 bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-black text-kulla-emerald-900 uppercase tracking-tight flex items-center gap-3">
              <ShoppingBag className="text-kulla-gold-500" /> Pesanan Terbaru (Lead Logs)
            </h2>
            <Link href="/admin/orders" className="text-xs font-bold text-kulla-gold-600 hover:underline">LIHAT SEMUA</Link>
          </div>

          <div className="space-y-4">
            {orders.length > 0 ? (
              orders.map((order) => (
                <div key={order.id} className="group p-5 bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 rounded-3xl transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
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
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <MapPin size={12} /> {order.customer.address.slice(0, 50)}...
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
                    <p className="text-lg font-black text-kulla-emerald-900">
                      Rp {order.total.toLocaleString('id-ID')}
                    </p>
                    <div className="flex items-center gap-2">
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
                      <Link 
                        href="/admin/orders"
                        className="p-2 bg-white rounded-lg shadow-sm border border-gray-100 text-gray-400 hover:text-kulla-emerald-700 transition-colors"
                      >
                        <ExternalLink size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                <ShoppingBag className="mx-auto text-gray-300 mb-4" size={48} />
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Belum ada pesanan tercatat</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
