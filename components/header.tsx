'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/context/cart-context'
import { ShoppingCart, Menu, X, ChevronDown } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'

// Nanti kategori ini bisa di-fetch dari Supabase
const CATEGORIES = [
  { href: '/catalog', label: 'Semua Produk' },
  { href: '/catalog?category=berlian', label: 'Berlian & Aksesoris' },
  { href: '/catalog?category=kerajinan', label: 'Kerajinan' },
  { href: '/catalog?category=kuliner', label: 'Kuliner' },
  { href: '/catalog?category=boneka', label: 'Boneka' },
]

export function Header() {
  const { getTotalItems } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const totalItems = getTotalItems()

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-kulla-emerald-900/97 backdrop-blur-md shadow-xl shadow-black/20'
          : 'bg-kulla-emerald-900'
      }`}
    >
      {/* Top gold accent line */}
      <div className="h-0.5 bg-gradient-to-r from-kulla-gold-700 via-kulla-gold-400 to-kulla-gold-700" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-18 py-3 relative">
          
          {/* Logo - Kiri */}
          <div className="flex-1 flex justify-start">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2.5">
              <div className="relative w-11 h-11">
                <Image
                  src="/kulla_logo.png"
                  alt="KULLA Logo"
                  fill
                  className="object-contain rounded-full ring-2 ring-kulla-gold-500/40"
                  sizes="44px"
                />
              </div>
              <div className="hidden sm:block leading-tight">
                <div className="font-display font-bold text-lg text-white tracking-wide">KULLA</div>
                <div className="text-[9px] text-kulla-gold-400 tracking-[0.25em] uppercase -mt-0.5">oleh-oleh banua</div>
              </div>
            </Link>
          </div>

          {/* Desktop Nav - Absolute Center supaya benar-benar di tengah */}
          <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-4 bg-kulla-emerald-800/60 rounded-full px-6 py-2 shadow-inner border border-kulla-emerald-700/50">
            {/* Katalog Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 px-2 py-2 text-white/80 hover:text-white font-bold text-sm tracking-widest transition-all duration-200">
                KATALOG <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0 z-50">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden py-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.label}
                      href={cat.href}
                      className="block px-4 py-2.5 text-sm font-medium text-kulla-emerald-900 hover:bg-kulla-warm hover:text-kulla-gold-600 transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-px h-4 bg-white/20 mx-1" />

            <Link
              href="/#pesona"
              className="px-2 py-2 text-white/80 hover:text-white font-bold text-sm tracking-widest transition-all duration-200"
            >
              TENTANG KAMI
            </Link>
          </nav>

          {/* Right Actions - Kanan */}
          <div className="flex-1 flex justify-end items-center gap-2">
            {/* Cart */}
            <Link
              href="/cart"
              className="relative p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
              aria-label="Keranjang belanja"
            >
              <ShoppingCart size={20} className="text-white" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-kulla-gold-500 text-kulla-emerald-900 text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center shadow-md">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen
                ? <X size={20} className="text-white" />
                : <Menu size={20} className="text-white" />
              }
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-[500px] opacity-100 pb-4' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-1.5 border-t border-white/10 pt-4 px-2">
            <div className="px-3 text-kulla-gold-400 font-bold text-xs uppercase tracking-widest mb-2 mt-1">
              Katalog Produk
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.label}
                  href={cat.href}
                  onClick={closeMobileMenu}
                  className="py-3 px-4 bg-white/5 hover:bg-white/10 text-white/90 hover:text-white rounded-xl text-sm font-semibold transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-kulla-gold-500 mr-3"></span>
                  {cat.label}
                </Link>
              ))}
            </div>
            
            <div className="h-px bg-white/10 my-3 mx-2" />
            
            <Link
              href="/#pesona"
              onClick={closeMobileMenu}
              className="py-3 px-4 bg-kulla-emerald-800/50 hover:bg-kulla-emerald-800 text-white hover:text-kulla-gold-400 rounded-xl font-bold text-sm tracking-widest transition-colors flex items-center justify-center"
            >
              TENTANG KAMI
            </Link>
          </nav>
        </div>
      </div>

      {/* Bottom gold accent line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-kulla-gold-500/40 to-transparent" />
    </header>
  )
}
