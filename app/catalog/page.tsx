import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { getProducts, getAllCategories, sortMainCategories, categoryWithChildrenIds, type Product } from '@/lib/products'
import Link from 'next/link'
import { ChevronRight, Search } from 'lucide-react'
import { Metadata } from 'next'

export async function generateMetadata({ searchParams }: CatalogPageProps): Promise<Metadata> {
  const params = await searchParams
  const categoryFilter = params.category
  const searchQuery = params.q
  
  let title = 'Katalog Produk Premium Kalimantan | KULLA'
  let description = 'Jelajahi koleksi lengkap oleh-oleh khas Kalimantan. Mulai dari snack, fashion sasirangan, perhiasan martapura hingga souvenir unik.'

  if (categoryFilter) {
    const allCategories = await getAllCategories()
    const currentCategory = allCategories.find(c => c.slug.toLowerCase() === categoryFilter.toLowerCase())
    const categoryTitle = currentCategory ? currentCategory.name : (TITLE_MAP[categoryFilter.toLowerCase()] || categoryFilter)
    
    title = `${categoryTitle} | Katalog KULLA`
    description = `Beli koleksi ${categoryTitle} terbaik dari Kalimantan. Produk autentik, kualitas premium, dan harga terpercaya.`
  }

  if (searchQuery) {
    title = `Hasil Pencarian untuk "${searchQuery}" | KULLA`
  }

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
    }
  }
}

// Filter logic moved inside or simplified
function getFilteredProducts(products: Product[], allCategories: any[], categorySlug?: string, searchQuery?: string, sortBy?: string) {
  let filtered = [...products]

  // Filter Kategori (termasuk sub-kategori)
  if (categorySlug) {
    const targetCategory = allCategories.find(c => c.slug.toLowerCase() === categorySlug.toLowerCase())
    
    if (targetCategory) {
      // ID kategori target beserta semua sub kategorinya
      const categoryIds = categoryWithChildrenIds(allCategories, targetCategory.id)

      filtered = filtered.filter(p => {
        // 1. Coba cocokkan dengan category_id jika ada
        if (p.category_id && categoryIds.includes(p.category_id)) return true
        
        // 2. Cocokkan dengan nama kategori
        const categoryNames = categoryIds.map(id => {
          const cat = allCategories.find(c => c.id === id)
          return cat?.name.toLowerCase()
        })
        if (categoryNames.includes(p.category.toLowerCase())) return true

        // 3. Kompatibilitas data lama: badge dulu dipakai sebagai sub kategori
        //    (aman dihapus setelah scripts/migrate-badge-to-subcategory.mjs dijalankan)
        if (p.badge) {
          return categoryNames.includes(p.badge.toLowerCase())
        }

        return false
      })
    } else {
      // Fallback jika slug tidak ditemukan di database
      filtered = filtered.filter(p => p.category.toLowerCase().includes(categorySlug.toLowerCase()))
    }
  }

  // Filter Pencarian Teks
  if (searchQuery) {
    const query = searchQuery.toLowerCase()
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query)
    )
  }

  // Sorting Logic
  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => (a.promo_price || a.price) - (b.promo_price || b.price))
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => (b.promo_price || b.price) - (a.promo_price || a.price))
  } else if (sortBy === 'latest') {
    filtered.sort((a, b) => b.id.localeCompare(a.id))
  }

  return filtered
}


// Map untuk judul halaman
const TITLE_MAP: Record<string, string> = {
  'snack': 'Koleksi Cemilan & Snack Khas',
  'fashion': 'Fashion & Kain Sasirangan',
  'jewellery': 'Perhiasan & Berlian Martapura',
  'souvenir': 'Souvenir & Kerajinan Tangan',
}

interface CatalogPageProps {
  searchParams: Promise<{ category?: string, q?: string, sort?: string }>
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams
  const categoryFilter = params.category
  const searchQuery = params.q
  const sortBy = params.sort || 'default'
  
  const [allProducts, allCategories] = await Promise.all([
    getProducts(),
    getAllCategories(),
  ])
  const displayedProducts = getFilteredProducts(allProducts, allCategories, categoryFilter, searchQuery, sortBy)
  
  // Find current category for title
  const currentCategory = allCategories.find(c => c.slug === categoryFilter)
  const pageTitle = currentCategory ? currentCategory.name : (categoryFilter ? (TITLE_MAP[categoryFilter] || `Kategori: ${categoryFilter}`) : 'Semua Katalog Produk')

  // Urutan kategori sama dengan menu header
  const mainCategories = sortMainCategories(allCategories)
  const activeMain = currentCategory
    ? (currentCategory.parent_id ? allCategories.find(c => c.id === currentCategory.parent_id) : currentCategory)
    : undefined
  const activeSubs = activeMain ? allCategories.filter(c => c.parent_id === activeMain.id) : []
  const categoryHref = (slug?: string) => {
    const p = new URLSearchParams()
    if (slug) p.set('category', slug)
    if (searchQuery) p.set('q', searchQuery)
    if (sortBy !== 'default') p.set('sort', sortBy)
    const qs = p.toString()
    return qs ? `/catalog?${qs}` : '/catalog'
  }

  // Helper untuk build URL filter
  const getFilterUrl = (cat?: string, sort?: string) => {
    const p = new URLSearchParams()
    if (cat || categoryFilter) p.set('category', cat || categoryFilter || '')
    if (searchQuery) p.set('q', searchQuery)
    if (sort || sortBy) p.set('sort', sort || sortBy || '')
    if (!cat && !categoryFilter) p.delete('category')
    if (!sort && !sortBy) p.delete('sort')
    return `/catalog?${p.toString()}`
  }


  return (
    <main className="min-h-screen bg-kulla-cream flex flex-col pt-[72px]">
      <Header initialProducts={allProducts} initialCategories={allCategories} />

      {/* Page Header */}
      <div className="bg-kulla-emerald-900 py-8 sm:py-12 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a017' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="flex items-center justify-center gap-2 text-white/60 text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
            <Link href="/" className="hover:text-white transition">Beranda</Link>
            <ChevronRight size={14} />
            <Link href="/catalog" className="hover:text-white transition">Katalog</Link>
            {activeMain && currentCategory?.parent_id && (
              <>
                <ChevronRight size={14} />
                <Link href={categoryHref(activeMain.slug)} className="hover:text-white transition">{activeMain.name}</Link>
              </>
            )}
            {categoryFilter && (
              <>
                <ChevronRight size={14} />
                <span className="text-kulla-gold-400">{currentCategory?.name || categoryFilter}</span>
              </>
            )}
          </div>
          <h1 className="font-display font-black text-2xl sm:text-4xl md:text-5xl text-kulla-gold-400 tracking-wide drop-shadow-md">
            {pageTitle}
          </h1>
          <div className="mx-auto mt-4 sm:mt-6 w-20 sm:w-24 h-1 rounded-full bg-gradient-to-r from-transparent via-kulla-gold-500 to-transparent" />
        </div>
      </div>

      {/* Search & Filter Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          
          {/* Search Bar */}
          <form action="/catalog" method="GET" className="relative max-w-2xl mx-auto mb-6">
            {categoryFilter && <input type="hidden" name="category" value={categoryFilter} />}
            <div className="relative flex items-center">
              <div className="absolute left-5 text-gray-400">
                <Search size={22} />
              </div>
              <input 
                type="text" 
                name="q"
                defaultValue={searchQuery || ''}
                placeholder="Cari produk..." 
                className="w-full pl-12 sm:pl-14 pr-20 sm:pr-32 py-3 sm:py-4 rounded-full border-2 border-kulla-emerald-800/15 focus:border-kulla-emerald-600 focus:outline-none focus:ring-4 focus:ring-kulla-emerald-800/10 text-gray-700 font-medium transition-all shadow-sm text-sm sm:text-base"
              />
              <button type="submit" className="absolute right-2 top-2 bottom-2 bg-kulla-emerald-800 hover:bg-kulla-emerald-900 text-white px-4 sm:px-8 rounded-full font-bold transition-all shadow-md hover:-translate-y-0.5 text-sm sm:text-base">
                Cari
              </button>
            </div>
            {searchQuery && (
              <div className="text-center mt-3 text-sm text-gray-500">
                Menampilkan hasil pencarian untuk: <span className="font-bold text-kulla-emerald-900">&quot;{searchQuery}&quot;</span>
              </div>
            )}
          </form>

          {/* Filter Chips & Sort */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full overflow-hidden">
            <div className="flex flex-col gap-3 w-full sm:w-auto min-w-0">
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1 w-full">
                <Link
                  href={categoryHref()}
                  className={`flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                    !categoryFilter 
                      ? 'bg-kulla-emerald-800 text-white shadow-md' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Semua
                </Link>
                {mainCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={categoryHref(cat.slug)}
                    className={`flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                      activeMain?.id === cat.id
                        ? 'bg-kulla-emerald-800 text-white shadow-md' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              {/* Sub kategori dari kategori yang sedang dipilih */}
              {activeMain && activeSubs.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 w-full">
                  <Link
                    href={categoryHref(activeMain.slug)}
                    className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                      currentCategory?.id === activeMain.id
                        ? 'border-kulla-emerald-800 text-kulla-emerald-800 bg-kulla-emerald-50'
                        : 'border-gray-200 text-gray-500 hover:border-gray-400'
                    }`}
                  >
                    Semua {activeMain.name}
                  </Link>
                  {activeSubs.map((sub) => (
                    <Link
                      key={sub.id}
                      href={categoryHref(sub.slug)}
                      className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        currentCategory?.id === sub.id
                          ? 'border-kulla-emerald-800 text-kulla-emerald-800 bg-kulla-emerald-50'
                          : 'border-gray-200 text-gray-500 hover:border-gray-400'
                      }`}
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-2xl border border-gray-100 overflow-x-auto no-scrollbar w-full sm:w-auto justify-between sm:justify-start min-w-0">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-3 flex-shrink-0">Urutkan:</span>
              <div className="flex gap-1 flex-shrink-0">
                {[
                  { id: 'default', label: 'Default' },
                  { id: 'price-asc', label: 'Termurah' },
                  { id: 'price-desc', label: 'Termahal' },
                  { id: 'latest', label: 'Terbaru' },
                ].map((s) => (
                  <Link
                    key={s.id}
                    href={`/catalog?${new URLSearchParams({
                      ...(categoryFilter ? { category: categoryFilter } : {}),
                      ...(searchQuery ? { q: searchQuery } : {}),
                      sort: s.id
                    }).toString()}`}
                    className={`px-3 sm:px-4 py-1.5 rounded-xl text-[11px] font-bold transition-all flex-shrink-0 ${
                      sortBy === s.id 
                        ? 'bg-white text-kulla-emerald-900 shadow-sm border border-gray-100' 
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Catalog Grid */}
      <section className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-gray-100">
            <div className="text-7xl mb-6 opacity-80">🔍</div>
            <h3 className="font-display font-bold text-3xl text-kulla-emerald-900 mb-3">Produk Tidak Ditemukan</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto text-lg">Maaf, kami tidak menemukan produk yang cocok dengan pencarian Anda.</p>
            <Link href="/catalog" className="inline-flex items-center gap-2 bg-kulla-emerald-800 text-white font-bold px-8 py-4 rounded-full hover:bg-kulla-emerald-900 transition-all hover:-translate-y-1 shadow-lg shadow-kulla-emerald-900/20">
              Reset Pencarian
            </Link>
          </div>
        )}
      </section>

      <Footer />
    </main>
  )
}
