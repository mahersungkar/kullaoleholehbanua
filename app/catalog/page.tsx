import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { PRODUCTS } from '@/lib/products'
import Link from 'next/link'
import { ChevronRight, Search } from 'lucide-react'

// Nanti fetch ini bisa diubah ke Supabase
function getFilteredProducts(categorySlug?: string, searchQuery?: string) {
  let filtered = PRODUCTS

  // Filter Kategori
  if (categorySlug) {
    const slugToCategory: Record<string, string> = {
      'berlian': 'Berlian & Aksesoris',
      'kerajinan': 'Souvenir', 
      'kuliner': 'Oleh-Oleh Makanan',
      'boneka': 'Souvenir'
    }
    const targetCategory = slugToCategory[categorySlug.toLowerCase()]
    if (targetCategory) {
      filtered = filtered.filter(p => p.category === targetCategory)
    } else {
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

  return filtered
}

// Map untuk judul halaman
const TITLE_MAP: Record<string, string> = {
  'berlian': 'Koleksi Berlian & Aksesoris',
  'kerajinan': 'Kerajinan Tangan',
  'kuliner': 'Kuliner Khas & Oleh-Oleh',
  'boneka': 'Boneka Tradisional',
}

interface CatalogPageProps {
  searchParams: Promise<{ category?: string, q?: string }>
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams
  const categoryFilter = params.category
  const searchQuery = params.q
  
  const displayedProducts = getFilteredProducts(categoryFilter, searchQuery)
  const pageTitle = categoryFilter ? (TITLE_MAP[categoryFilter] || `Kategori: ${categoryFilter}`) : 'Semua Katalog Produk'

  return (
    <main className="min-h-screen bg-kulla-cream flex flex-col">
      <Header />

      {/* Page Header */}
      <div className="bg-kulla-emerald-900 py-12 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a017' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="flex items-center justify-center gap-2 text-white/60 text-sm font-semibold mb-4">
            <Link href="/" className="hover:text-white transition">Beranda</Link>
            <ChevronRight size={14} />
            <Link href="/catalog" className="hover:text-white transition">Katalog</Link>
            {categoryFilter && (
              <>
                <ChevronRight size={14} />
                <span className="text-kulla-gold-400 capitalize">{categoryFilter}</span>
              </>
            )}
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-kulla-gold-400 tracking-wide drop-shadow-md">
            {pageTitle}
          </h1>
          <div className="mx-auto mt-6 w-24 h-1 rounded-full bg-gradient-to-r from-transparent via-kulla-gold-500 to-transparent" />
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
                placeholder="Cari nama produk atau deskripsi..." 
                className="w-full pl-14 pr-32 py-4 rounded-full border-2 border-kulla-emerald-800/15 focus:border-kulla-emerald-600 focus:outline-none focus:ring-4 focus:ring-kulla-emerald-800/10 text-gray-700 font-medium transition-all shadow-sm"
              />
              <button type="submit" className="absolute right-2 top-2 bottom-2 bg-kulla-emerald-800 hover:bg-kulla-emerald-900 text-white px-8 rounded-full font-bold transition-all shadow-md hover:-translate-y-0.5">
                Cari
              </button>
            </div>
            {searchQuery && (
              <div className="text-center mt-3 text-sm text-gray-500">
                Menampilkan hasil pencarian untuk: <span className="font-bold text-kulla-emerald-900">&quot;{searchQuery}&quot;</span>
              </div>
            )}
          </form>

          {/* Filter Chips */}
          <div className="flex items-center justify-center gap-3 overflow-x-auto no-scrollbar pb-2">
            <Link
              href={`/catalog${searchQuery ? `?q=${searchQuery}` : ''}`}
              className={`flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                !categoryFilter 
                  ? 'bg-kulla-emerald-800 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Semua Kategori
            </Link>
            {[
              { slug: 'berlian', label: 'Berlian' },
              { slug: 'kerajinan', label: 'Kerajinan' },
              { slug: 'kuliner', label: 'Kuliner' },
              { slug: 'boneka', label: 'Boneka' },
            ].map((cat) => (
              <Link
                key={cat.slug}
                href={`/catalog?category=${cat.slug}${searchQuery ? `&q=${searchQuery}` : ''}`}
                className={`flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                  categoryFilter === cat.slug 
                    ? 'bg-kulla-emerald-800 text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </Link>
            ))}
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
