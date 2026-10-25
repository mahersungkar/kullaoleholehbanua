'use client'
    
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package,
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
  { href: '/admin/products', label: 'Produk', icon: Package },
  { href: '/admin/articles', label: 'Artikel', icon: BookOpen },
  { href: '/admin/settings', label: 'Pengaturan', icon: Settings },
]

const SIDEBAR_MIN = 80
const SIDEBAR_MAX = 400
const SIDEBAR_DEFAULT = 256
// Below this width only icons are shown
const SIDEBAR_COMPACT = 160

export function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSidebarHidden, setIsSidebarHidden] = useState(false)
  const [sidebarWidth, setSidebarWidth] = useState(SIDEBAR_DEFAULT)
  const [isResizing, setIsResizing] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    try {
      setIsSidebarHidden(localStorage.getItem('admin-sidebar-hidden') === '1')
      const saved = Number(localStorage.getItem('admin-sidebar-width'))
      if (saved >= SIDEBAR_MIN && saved <= SIDEBAR_MAX) setSidebarWidth(saved)
    } catch {}
  }, [])

  // Drag the sidebar's right edge left/right to resize it
  const startResize = (e: React.PointerEvent) => {
    e.preventDefault()
    setIsResizing(true)
    let width = sidebarWidth
    const onMove = (ev: PointerEvent) => {
      width = Math.min(SIDEBAR_MAX, Math.max(SIDEBAR_MIN, ev.clientX))
      setSidebarWidth(width)
    }
    const onUp = () => {
      setIsResizing(false)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      try { localStorage.setItem('admin-sidebar-width', String(width)) } catch {}
    }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const isCompact = sidebarWidth < SIDEBAR_COMPACT

  const closeMenu = () => setIsMobileMenuOpen(false)

  // Mobile opens the drawer; desktop slides the sidebar in/out so content gets the full width
  const toggleMenu = () => {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setIsSidebarHidden(hidden => {
        try { localStorage.setItem('admin-sidebar-hidden', hidden ? '0' : '1') } catch {}
        return !hidden
      })
    } else {
      setIsMobileMenuOpen(true)
    }
  }

  const SidebarContent = ({ compact = false }: { compact?: boolean }) => (
    <>
      <div className={`h-28 shrink-0 flex items-center justify-center border-b border-white/10 ${compact ? 'p-3' : 'p-6'}`}>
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
      
      <nav className={`flex-1 py-6 space-y-2 ${compact ? 'px-3' : 'px-4'}`}>
        {MENU_ITEMS.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              title={compact ? item.label : undefined}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-semibold ${compact ? 'justify-center' : ''} ${
                isActive 
                  ? 'bg-kulla-gold-500 text-kulla-emerald-900 shadow-lg shadow-kulla-gold-500/20' 
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <item.icon size={18} className={isActive ? 'text-kulla-emerald-900' : 'text-kulla-gold-500'} />
              {!compact && item.label}
            </Link>
          )
        })}
      </nav>

      <div className={`shrink-0 border-t border-white/10 ${compact ? 'p-3' : 'p-4'}`}>
        <Link 
          href="/admin/profile" 
          onClick={closeMenu}
          title={compact ? 'Profil Admin' : undefined}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-semibold mb-2 ${compact ? 'justify-center' : ''} ${
            pathname === '/admin/profile' ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          <User size={18} />
          {!compact && 'Profil Admin'}
        </Link>
        <LogoutButton compact={compact} />
      </div>
    </>
  )

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <aside
        style={{ width: sidebarWidth }}
        className={`bg-kulla-emerald-900 text-white flex-col hidden lg:flex fixed inset-y-0 left-0 z-50 overflow-y-auto overflow-x-hidden ${
          isResizing ? '' : 'transition-transform duration-300 ease-in-out'
        } ${isSidebarHidden ? '-translate-x-full' : 'translate-x-0'}`}
      >
        <SidebarContent compact={isCompact} />
      </aside>

      {/* Desktop resize handle — drag left/right */}
      {!isSidebarHidden && (
        <div
          onPointerDown={startResize}
          onDoubleClick={() => {
            setSidebarWidth(SIDEBAR_DEFAULT)
            try { localStorage.setItem('admin-sidebar-width', String(SIDEBAR_DEFAULT)) } catch {}
          }}
          style={{ left: sidebarWidth - 4 }}
          title="Geser untuk mengubah lebar menu (klik 2x untuk reset)"
          className="hidden lg:block fixed inset-y-0 z-[55] w-2 cursor-col-resize group"
        >
          <div className={`mx-auto h-full w-0.5 transition-colors ${isResizing ? 'bg-kulla-gold-500' : 'bg-transparent group-hover:bg-kulla-gold-500/70'}`} />
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      <div 
        className={`lg:hidden fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMenu}
      />

      {/* Mobile Sidebar Drawer */}
      <aside 
        className={`lg:hidden fixed inset-y-0 left-0 z-[70] w-72 bg-kulla-emerald-900 text-white flex flex-col overflow-y-auto transition-transform duration-300 ease-in-out transform ${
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
      <main
        style={{ '--sidebar-w': `${isSidebarHidden ? 0 : sidebarWidth}px` } as React.CSSProperties}
        className={`flex-1 flex flex-col min-w-0 lg:pl-[var(--sidebar-w)] ${isResizing ? '' : 'transition-[padding] duration-300 ease-in-out'}`}
      >
        {/* Topbar */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleMenu}
              title={isSidebarHidden ? 'Tampilkan menu' : 'Sembunyikan menu'}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
            <h2 className="font-bold text-lg sm:text-xl text-gray-800 line-clamp-1">Sistem Manajemen KULLA</h2>
          </div>

          <Link href="/admin/profile" className="flex items-center gap-3 sm:gap-4 hover:bg-gray-50 p-2 rounded-xl transition-colors group">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-900">Admin Super</p>
              <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest">Admin</p>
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
