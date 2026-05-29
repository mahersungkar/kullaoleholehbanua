'use client'
    
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Tags, 
  Image as ImageIcon, 
  Settings, 
  LogOut, 
  BookOpen, 
  User,
  Menu,
  X
} from 'lucide-react'
import { LogoutButton } from '@/components/logout-button'
import { usePathname } from 'next/navigation'

const MENU_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/orders', label: 'Pesanan', icon: ShoppingBag },
  { href: '/admin/banners', label: 'Banners', icon: ImageIcon },
  { href: '/admin/categories', label: 'Kategori', icon: Tags },
  { href: '/admin/products', label: 'Produk', icon: ShoppingBag },
  { href: '/admin/articles', label: 'Artikel', icon: BookOpen },
  { href: '/admin/settings', label: 'Pengaturan', icon: Settings },
]

export function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const closeMenu = () => setIsMobileMenuOpen(false)

  const SidebarContent = () => (
    <>
      <div className="h-28 flex items-center justify-center border-b border-white/10 p-6">
        <Link href="/admin" onClick={closeMenu} className="relative w-full h-full">
          <Image
            src="/kulla_logo.png"
            alt="KULLA Admin"
            fill
            className="object-contain"
            priority
          />
        </Link>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        {MENU_ITEMS.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-semibold ${
                isActive 
                  ? 'bg-kulla-gold-500 text-kulla-emerald-900 shadow-lg shadow-kulla-gold-500/20' 
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <item.icon size={18} className={isActive ? 'text-kulla-emerald-900' : 'text-kulla-gold-500'} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link 
          href="/admin/profile" 
          onClick={closeMenu}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-semibold mb-2 ${
            pathname === '/admin/profile' ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          <User size={18} />
          Profil Admin
        </Link>
        <LogoutButton />
      </div>
    </>
  )

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-kulla-emerald-900 text-white flex flex-col hidden lg:flex fixed inset-y-0 left-0 z-50">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <div 
        className={`lg:hidden fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMenu}
      />

      {/* Mobile Sidebar Drawer */}
      <aside 
        className={`lg:hidden fixed inset-y-0 left-0 z-[70] w-72 bg-kulla-emerald-900 text-white flex flex-col transition-transform duration-300 ease-in-out transform ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none invisible'
        }`}
      >
        <div className="absolute top-6 right-4 lg:hidden">
          <button onClick={closeMenu} className="p-2 text-white/70 hover:text-white">
            <X size={24} />
          </button>
        </div>
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Topbar */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
            <h2 className="font-bold text-lg sm:text-xl text-gray-800 line-clamp-1">Sistem Manajemen KULLA</h2>
          </div>

          <Link href="/admin/profile" className="flex items-center gap-3 sm:gap-4 hover:bg-gray-50 p-2 rounded-xl transition-colors group">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-900">Admin Super</p>
              <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest">Super Admin</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-kulla-emerald-100 flex items-center justify-center text-kulla-emerald-800 font-bold group-hover:bg-kulla-emerald-200 transition-colors">
              AS
            </div>
          </Link>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 sm:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
