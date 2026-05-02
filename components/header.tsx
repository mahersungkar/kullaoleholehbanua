'use client'

import Link from 'next/link'
import { useCart } from '@/context/cart-context'
import { ShoppingCart, Menu } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const { getTotalItems } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const totalItems = getTotalItems()

  return (
    <header className="sticky top-0 z-50 bg-kulla-dark-green text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="bg-kulla-cream text-kulla-dark-green font-black text-2xl w-12 h-12 rounded-full flex items-center justify-center">
                K
              </div>
              <span className="font-black text-2xl hidden sm:inline">KULLA</span>
            </div>
          </Link>

          {/* Nav - Desktop */}
          <nav className="hidden md:flex gap-8">
            <Link
              href="/"
              className="hover:text-kulla-cream transition font-semibold"
            >
              Katalog
            </Link>
            <Link
              href="/cart"
              className="hover:text-kulla-cream transition font-semibold"
            >
              Keranjang
            </Link>
          </nav>

          {/* Cart Icon */}
          <Link href="/cart">
            <button className="relative p-2 hover:bg-kulla-green rounded-lg transition">
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-kulla-green">
            <Link href="/" className="block py-2 hover:text-kulla-cream transition">
              Katalog
            </Link>
            <Link href="/cart" className="block py-2 hover:text-kulla-cream transition">
              Keranjang
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
