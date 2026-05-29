'use client'

import Link from 'next/link'
import { Category } from '@/lib/products'
import { motion } from 'framer-motion'

interface SubCategoryShowcaseProps {
  allCategories: Category[]
  categoryFilter?: string
  searchQuery?: string
  sortBy?: string
}

export function SubCategoryShowcase({ allCategories, categoryFilter, searchQuery, sortBy }: SubCategoryShowcaseProps) {
  if (!categoryFilter) return null

  const current = allCategories.find(c => c.slug === categoryFilter)
  if (!current) return null

  // Dapatkan sub-kategori: 
  // Jika current adalah parent, ambil anak-anaknya.
  // Jika current adalah anak, ambil saudara-saudaranya.
  let subCategories: Category[] = []
  let parentCategory: Category | undefined
  
  if (!current.parent_id) {
    subCategories = allCategories.filter(c => c.parent_id === current.id)
    parentCategory = current
  } else {
    subCategories = allCategories.filter(c => c.parent_id === current.parent_id)
    parentCategory = allCategories.find(c => c.id === current.parent_id)
  }

  if (subCategories.length === 0) return null

  return (
    <div className="bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {/* Link "All" for the parent category */}
          <Link 
            href={`/catalog?category=${parentCategory?.slug || ''}${searchQuery ? `&q=${searchQuery}` : ''}${sortBy !== 'default' ? `&sort=${sortBy}` : ''}`}
            className="flex-shrink-0"
          >
            <div className={`
              px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 border shadow-sm cursor-pointer select-none
              ${categoryFilter === parentCategory?.slug 
                ? 'bg-kulla-emerald-800 text-white border-kulla-emerald-800 shadow-lg shadow-kulla-emerald-900/10 scale-[1.02]' 
                : 'bg-white text-gray-500 border-gray-200 hover:text-kulla-gold-600 hover:border-kulla-gold-500 hover:scale-[1.02]'
              }
            `}>
              SEMUA
            </div>
          </Link>

          {subCategories.map((sub, index) => {
            const isActive = categoryFilter === sub.slug
            const href = `/catalog?category=${sub.slug}${searchQuery ? `&q=${searchQuery}` : ''}${sortBy !== 'default' ? `&sort=${sortBy}` : ''}`
            
            return (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex-shrink-0"
              >
                <Link 
                  href={href}
                  className="block"
                >
                  <div className={`
                    px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 border shadow-sm cursor-pointer select-none
                    ${isActive 
                      ? 'bg-kulla-emerald-800 text-white border-kulla-emerald-800 shadow-lg shadow-kulla-emerald-900/10 scale-[1.02]' 
                      : 'bg-white text-gray-500 border-gray-200 hover:text-kulla-gold-600 hover:border-kulla-gold-500 hover:scale-[1.02]'
                    }
                  `}>
                    {sub.name}
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
