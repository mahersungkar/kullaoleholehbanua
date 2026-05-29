'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/context/cart-context'
import { Menu, X, ChevronDown, Search, User, Heart, ShoppingBag } from 'lucide-react'
import { useState, useEffect, useCallback, useRef } from 'react'
import { getProducts, getAllCategories, type Product, type Category } from '@/lib/products'
import { useRouter } from 'next/navigation'


const DEFAULT_CATEGORIES: Category[] = [
  { id: 'adc62455-6d9e-4b05-986a-3934cc13ba5b', name: 'Snack', slug: 'snack', parent_id: null },
  { id: 'f53ada06-e522-49f1-9360-33f03f7ed6b2', name: 'Fashion', slug: 'fashion', parent_id: null },
  { id: 'b3489a58-9684-49fe-a322-4aef61dd890b', name: 'Jewellery', slug: 'jewellery', parent_id: null },
  { id: '8877d343-25fe-46dd-92d1-679c80951bb9', name: 'Souvenir', slug: 'souvenir', parent_id: null },
  { id: '2ce9face-0a49-4631-b31b-a068c69e9fc9', name: 'Amplang', slug: 'amplang', parent_id: 'adc62455-6d9e-4b05-986a-3934cc13ba5b' }
]

const DEFAULT_NAV_ITEMS = [
  { href: '/catalog?category=snack', label: 'Snack' },
  { href: '/catalog?category=fashion', label: 'Fashion' },
  { href: '/catalog?category=jewellery', label: 'Jewellery' },
  { href: '/catalog?category=souvenir', label: 'Souvenir' }
]

// Nanti kategori ini bisa di-fetch dari Supabase
export function Header() {
  const { getTotalItems } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES)
  const [navItems, setNavItems] = useState<{ href: string, label: string }[]>(DEFAULT_NAV_ITEMS)
  
  const totalItems = getTotalItems()
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const router = useRouter()

  useEffect(() => {
    async function loadData() {
      const prods = await getProducts()
      setAllProducts(prods)
    }
    loadData()
  }, [])

  const handleMouseEnter = (cat: string | null) => {
    if (menuTimeoutRef.current) clearTimeout(menuTimeoutRef.current)
    setHoveredCategory(cat)
  }

  const handleMouseLeave = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setHoveredCategory(null)
    }, 150)
  }

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await getAllCategories()
        if (data) {
          setCategories(data)
          const mainCategories = data.filter((cat: Category) => !cat.parent_id)
          
          // Enforce order: Snack, Fashion, Jewellery, Souvenir
          const order = ['snack', 'fashion', 'jewellery', 'souvenir']
          const dynamicCats = mainCategories
            .sort((a, b) => {
              const indexA = order.indexOf(a.slug.toLowerCase())
              const indexB = order.indexOf(b.slug.toLowerCase())
              if (indexA === -1 && indexB === -1) return a.name.localeCompare(b.name)
              if (indexA === -1) return 1
              if (indexB === -1) return -1
              return indexA - indexB
            })
            .map((cat: Category) => ({
              href: `/catalog?category=${cat.slug}`,
              label: cat.name
            }))
          setNavItems(dynamicCats)
        }
      } catch (err) {
        console.error('Failed to load header categories')
      }
    }
    loadCategories()
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/catalog?q=${encodeURIComponent(searchQuery.trim())}`)
      setIsSearchOpen(false)
      setSearchQuery('')
    }
  }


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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100'
          : 'bg-white border-b border-gray-50'
      }`}
    >
      {/* Top gold accent line */}
      <div className="h-0.5 bg-gradient-to-r from-kulla-gold-700 via-kulla-gold-400 to-kulla-gold-700" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20 relative">
          
          {/* Logo - Kiri */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <div className="relative w-32 sm:w-40 h-12 sm:h-16">
                <Image
                  src="/kulla_logo.png"
                  alt="KULLA Logo"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Desktop Nav - Centered */}
          <nav className="hidden lg:flex items-center gap-8 h-full">
            {navItems.map((item) => (
              <Link 
                key={item.href}
                href={item.href} 
                onMouseEnter={() => {
                  const slug = item.href.split('category=')[1] || null;
                  handleMouseEnter(slug)
                }}
                onMouseLeave={handleMouseLeave}
                className={`relative flex items-center h-20 text-[14px] font-bold tracking-[0.05em] uppercase text-black border-b-[3px] transition-all duration-200 ${
                  (hoveredCategory && item.href.includes(hoveredCategory)) ? 'border-black' : 'border-transparent hover:border-black'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link 
              href="/#pesona" 
              className="relative flex items-center h-20 text-[14px] font-normal tracking-[0.05em] uppercase text-black border-b-[3px] border-transparent hover:border-black transition-all duration-200"
            >
              TENTANG KAMI
            </Link>
          </nav>

          {/* Right Actions - Kanan */}
          <div className="flex items-center gap-5">
            {/* Search Input (Adidas Style) */}
            <div className={`hidden md:flex items-center bg-[#ECEFF1] rounded-sm px-3 py-2 w-48 transition-all focus-within:w-80 ${isSearchOpen ? 'w-80 outline outline-2 outline-black bg-white' : ''}`}>
              <input 
                type="text" 
                placeholder="Cari"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-500 text-black font-medium"
              />
              {searchQuery ? (
                <button onClick={() => { setSearchQuery(''); setIsSearchOpen(false); }}>
                  <X size={18} className="text-black" />
                </button>
              ) : (
                <Search size={20} strokeWidth={1.5} className="text-black" />
              )}
            </div>

            {/* Mobile Search Icon */}
            <button
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                if (mobileMenuOpen) setMobileMenuOpen(false);
              }}
              className="md:hidden p-2 text-black hover:text-gray-600 transition-colors duration-200"
              aria-label="Cari produk"
            >
              {isSearchOpen ? <X size={24} strokeWidth={1.5} /> : <Search size={24} strokeWidth={1.5} />}
            </button>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative p-2 text-black hover:text-gray-600 transition-colors duration-200"
              aria-label="Keranjang belanja"
            >
              <ShoppingBag size={24} strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-2 bg-[#4E8873] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden p-2 text-black hover:text-gray-600 transition-colors"
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                if (isSearchOpen) setIsSearchOpen(false);
              }}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen
                ? <X size={26} strokeWidth={1.5} />
                : <Menu size={26} strokeWidth={1.5} />
              }
            </button>
          </div>
        </div>
      </div>


      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Drawer Panel */}
      <div
        className={`lg:hidden fixed top-0 right-0 bottom-0 z-50 w-[280px] max-w-[85vw] bg-white/95 backdrop-blur-md shadow-2xl border-l border-gray-100 flex flex-col p-6 transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none invisible'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-6 border-b border-gray-100">
          <div className="relative w-28 h-10">
            <Image
              src="/kulla_logo.png"
              alt="KULLA Logo"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
          <button 
            onClick={closeMobileMenu} 
            className="p-2 text-black hover:text-gray-600 transition-colors"
            aria-label="Tutup menu"
          >
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        {/* Drawer Content */}
        <nav className="flex flex-col gap-1.5 pt-6 flex-grow overflow-y-auto no-scrollbar">
          <div className="px-1 text-kulla-gold-400 font-bold text-xs uppercase tracking-widest mb-2">
            Katalog Produk
          </div>
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const slug = item.href.split('category=')[1];
              const subs = categories.filter(c => {
                const parent = categories.find(p => p.slug === slug);
                return c.parent_id === parent?.id;
              });

              return (
                <div key={item.href} className="flex flex-col gap-1">
                  <Link
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="py-3 px-4 bg-gray-50 hover:bg-gray-100 text-kulla-emerald-900/90 hover:text-kulla-emerald-900 rounded-xl text-sm font-bold tracking-widest transition-colors flex items-center justify-between group"
                  >
                    {item.label}
                    <span className="w-1.5 h-1.5 rounded-full bg-kulla-gold-500 group-hover:scale-150 transition-transform"></span>
                  </Link>
                  
                  {/* Mobile Sub-categories */}
                  {subs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 px-4 mb-2">
                      {subs.map(sub => (
                        <Link
                          key={sub.id}
                          href={`/catalog?category=${sub.slug}`}
                          onClick={closeMobileMenu}
                          className="text-[9px] font-bold text-gray-500 hover:text-kulla-gold-600 bg-white border border-gray-100 px-2.5 py-1 rounded-full uppercase tracking-tighter"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          
          <div className="h-px bg-gray-100 my-4" />
          
          <Link
            href="/#pesona"
            onClick={closeMobileMenu}
            className="py-3.5 px-4 bg-kulla-gold-600/20 hover:bg-kulla-gold-600 text-kulla-gold-400 hover:text-white rounded-xl font-black text-sm tracking-[0.2em] transition-all flex items-center justify-center border border-kulla-gold-600/30"
          >
            TENTANG KAMI
          </Link>
        </nav>
      </div>

      {/* Bottom gold accent line */}
      <div className={`h-px bg-gradient-to-r from-transparent via-kulla-gold-500/40 to-transparent transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-100'}`} />

      {/* Mega Menu Panel (Adidas Style) */}
      <div
        className={`absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-500 ease-out border-b border-gray-100 overflow-hidden ${
          hoveredCategory ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
        onMouseEnter={() => {
          if (menuTimeoutRef.current) clearTimeout(menuTimeoutRef.current)
        }}
        onMouseLeave={handleMouseLeave}
      >
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="font-display font-black text-3xl text-kulla-emerald-900 uppercase tracking-tight">
                Koleksi <span className="text-kulla-gold-600">{hoveredCategory}</span>
              </h3>
              <div className="w-16 h-1 bg-kulla-gold-500 mt-2" />
            </div>
            <Link 
              href={`/catalog?category=${hoveredCategory}`}
              className="text-sm font-black tracking-widest text-kulla-emerald-800 hover:text-kulla-gold-600 transition-colors border-b-2 border-kulla-emerald-800 flex items-center gap-2"
            >
              LIHAT SEMUA PRODUK
            </Link>
          </div>

          <div className="flex flex-col md:flex-row gap-10">
            {/* Left side: Sub-categories list (Adidas Style) */}
            <div className="w-full md:w-1/4 border-r border-gray-100 pr-10">
              <h4 className="font-black text-xs text-gray-400 uppercase tracking-[0.2em] mb-6">Sub Kategori</h4>
              <div className="flex flex-col gap-4">
                {categories
                  .filter(c => {
                    const parent = categories.find(p => p.slug === hoveredCategory);
                    return c.parent_id === parent?.id;
                  })
                  .map(sub => (
                    <Link 
                      key={sub.id}
                      href={`/catalog?category=${sub.slug}`}
                      onClick={() => setHoveredCategory(null)}
                      className="text-sm font-bold text-black hover:text-kulla-gold-600 transition-colors uppercase tracking-wider"
                    >
                      {sub.name}
                    </Link>
                  ))}
                {categories.filter(c => {
                    const parent = categories.find(p => p.slug === hoveredCategory);
                    return c.parent_id === parent?.id;
                }).length === 0 && (
                  <p className="text-xs text-gray-400 italic">Belum ada sub kategori</p>
                )}
              </div>
            </div>

            {/* Right side: Featured Products */}
            <div className="w-full md:w-3/4">
              <h4 className="font-black text-xs text-gray-400 uppercase tracking-[0.2em] mb-6">Produk Terpopuler</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {allProducts
                  .filter(p => {
                    const parent = categories.find(p => p.slug === hoveredCategory);
                    if (!parent) return false;
                    
                    const childrenIds = categories.filter(c => c.parent_id === parent.id).map(c => c.id);
                    const allTargetIds = [parent.id, ...childrenIds];
                    
                    // Match by category_id or name
                    if (p.category_id && allTargetIds.includes(p.category_id)) return true;
                    
                    const allTargetNames = allTargetIds.map(id => categories.find(c => c.id === id)?.name.toLowerCase());
                    return allTargetNames.includes(p.category.toLowerCase());
                  })
                  .slice(0, 4)
                  .map((product) => (
                    <Link 
                      key={product.id} 
                      href={`/product/${product.id}`}
                      onClick={() => setHoveredCategory(null)}
                      className="group block"
                    >
                      <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden mb-3">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                      </div>
                      <h4 className="font-bold text-[11px] text-kulla-emerald-900 uppercase tracking-wider mb-1 line-clamp-1 group-hover:text-kulla-gold-600 transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-[10px] text-gray-500 font-medium tracking-widest">
                        IDR {product.price.toLocaleString('id-ID')}
                      </p>
                    </Link>
                  ))}
                  
                {allProducts.filter(p => {
                  const cat = hoveredCategory?.toLowerCase()
                  return p.category.toLowerCase() === cat
                }).length === 0 && (
                  <div className="col-span-4 py-10 text-center text-gray-400 italic text-sm">
                    Belum ada produk untuk kategori ini
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Search Results Panel (Adidas Dropdown Style) */}
      <div 
        className={`absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-300 border-b border-gray-200 overflow-y-auto ${
          isSearchOpen ? 'max-h-[90vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        } ${!searchQuery.trim() ? 'md:max-h-0 md:opacity-0 md:pointer-events-none' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10">
          {/* Mobile Search Input - Only visible on mobile and when search is open */}
          <div className="md:hidden mb-8">
            <form onSubmit={handleSearch} className="relative flex items-center">
              <input 
                type="text" 
                placeholder="Cari produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#ECEFF1] rounded-sm py-3 pl-12 pr-4 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-black transition-all"
                autoFocus={isSearchOpen}
              />
              <Search size={20} className="absolute left-4 text-black" strokeWidth={1.5} />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              )}
            </form>
          </div>

          {!searchQuery.trim() ? (
            <div className="md:hidden">
              <h3 className="font-bold text-xs text-gray-400 uppercase tracking-[0.2em] mb-4">Kategori Populer</h3>
              <div className="grid grid-cols-2 gap-3">
                {['Snack', 'Fashion', 'Jewellery', 'Souvenir'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setSearchQuery(cat); router.push(`/catalog?category=${cat.toLowerCase()}`); setIsSearchOpen(false); }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-sm text-sm font-bold text-black border border-gray-100 active:bg-gray-100"
                  >
                    {cat}
                    <ChevronDown size={16} className="-rotate-90 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col md:grid md:grid-cols-12 gap-10">
              {/* Left side: Saran */}
              <div className="md:col-span-4 md:border-r md:border-gray-100 md:pr-10">
                <h3 className="font-bold text-lg text-black uppercase tracking-wider mb-6">Saran</h3>
                <div className="flex flex-col gap-4">
                  <Link 
                    href={`/catalog?q=${searchQuery}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="text-sm font-bold text-black hover:underline underline-offset-4 decoration-2"
                  >
                    Lihat semua "{searchQuery}"
                  </Link>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {['Snack', 'Fashion', 'Jewellery', 'Souvenir'].filter(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())).map(tag => (
                      <button
                        key={tag}
                        onClick={() => { setSearchQuery(tag); router.push(`/catalog?category=${tag.toLowerCase()}`); setIsSearchOpen(false); }}
                        className="px-4 py-1.5 bg-gray-50 hover:bg-gray-100 text-xs font-bold text-gray-600 rounded-sm transition-all border border-gray-100"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right side: Produk */}
              <div className="md:col-span-8">
                <h3 className="font-bold text-lg text-black uppercase tracking-wider mb-6">Produk</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {allProducts
                  .filter(p => 
                    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    p.category?.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .slice(0, 4)
                  .map((product) => (
                    <Link 
                      key={product.id} 
                      href={`/product/${product.id}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="group flex gap-4"
                    >
                      <div className="relative w-20 h-24 bg-gray-50 flex-shrink-0 overflow-hidden">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-0.5">{product.category}</p>
                        <h4 className="font-bold text-sm text-black group-hover:underline line-clamp-1">{product.name}</h4>
                        <p className="text-sm font-bold text-black mt-1">
                          IDR {product.price.toLocaleString('id-ID')}
                        </p>
                      </div>
                    </Link>
                  ))}
                
                {allProducts.filter(p => 
                  p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                  p.category?.toLowerCase().includes(searchQuery.toLowerCase())
                ).length === 0 && (
                  <div className="col-span-2 py-10 text-gray-400 italic text-sm">
                    Tidak ada produk yang ditemukan untuk "{searchQuery}"
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  </header>
  )
}
