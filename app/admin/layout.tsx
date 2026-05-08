import Link from 'next/link'
import Image from 'next/image'
import { LayoutDashboard, ShoppingBag, Tags, Image as ImageIcon, Settings, LogOut, BookOpen, User } from 'lucide-react'
import AuthGuard from '@/components/auth-guard'
export const metadata = {
  title: 'KULLA Admin Dashboard',
}

const MENU_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/orders', label: 'Pesanan', icon: ShoppingBag },
  { href: '/admin/banners', label: 'Banners', icon: ImageIcon },
  { href: '/admin/categories', label: 'Kategori', icon: Tags },
  { href: '/admin/products', label: 'Produk', icon: ShoppingBag },
  { href: '/admin/articles', label: 'Artikel', icon: BookOpen },
  { href: '/admin/settings', label: 'Pengaturan', icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-kulla-emerald-900 text-white flex flex-col hidden md:flex">
        <div className="h-28 flex items-center justify-center border-b border-white/10 p-6">
          <Link href="/admin" className="relative w-full h-full">
            <Image
              src="/kulla_logo.png"
              alt="KULLA Admin"
              fill
              className="object-contain"
              priority
            />
          </Link>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2">
          {MENU_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-sm font-semibold"
            >
              <item.icon size={18} className="text-kulla-gold-500" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link href="/admin/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-sm font-semibold mb-2">
            <User size={18} />
            Profil Admin
          </Link>
          <button 
            onClick={async () => {
              const { supabase } = await import('@/lib/supabase');
              await supabase.auth.signOut();
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/20 text-red-300 hover:text-red-200 transition-colors text-sm font-semibold"
          >
            <LogOut size={18} />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">
          <h2 className="font-bold text-xl text-gray-800">Sistem Manajemen KULLA</h2>
          <Link href="/admin/profile" className="flex items-center gap-4 hover:bg-gray-50 p-2 rounded-xl transition-colors group">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-900">Admin Pusat</p>
              <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest">Super Admin</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-kulla-emerald-100 flex items-center justify-center text-kulla-emerald-800 font-bold group-hover:bg-kulla-emerald-200 transition-colors">
              AD
            </div>
          </Link>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
    </AuthGuard>
  )
}
