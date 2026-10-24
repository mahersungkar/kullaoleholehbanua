'use client'

import { useState, useEffect, useMemo } from 'react'
import { 
  Loader2, 
  Plus, 
  Trash2, 
  Edit2, 
  ChevronRight, 
  ChevronDown, 
  MoreVertical,
  Lock,
  Search,
  FolderPlus
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"

interface Category {
  id: string;
  name: string;
  slug: string;
  position?: number;
  parent_id: string | null;
  is_fixed: boolean;
  created_at?: string;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'add' | 'edit' | 'sub'>('add')
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState({ name: '', slug: '', position: 0, parent_id: null as string | null })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [productCounts, setProductCounts] = useState<Record<string, number>>({})

  useEffect(() => {
    fetchCategories()
    fetchProductCounts()
  }, [])

  const fetchProductCounts = async () => {
    try {
      const res = await fetch('/api/products', { cache: 'no-store' })
      if (!res.ok) return
      const products: { category_id: string | null }[] = await res.json()
      const counts: Record<string, number> = {}
      products.forEach(p => {
        if (p.category_id) counts[p.category_id] = (counts[p.category_id] || 0) + 1
      })
      setProductCounts(counts)
    } catch {
      // Jumlah produk hanya informasi tambahan
    }
  }

  const fetchCategories = async () => {
    setIsLoading(true)
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('position', { ascending: true })
        .order('name', { ascending: true })
      if (error) throw error
      setCategories(data || [])
    } catch (error: any) {
      toast.error('Gagal mengambil kategori')
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedIds)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedIds(newExpanded)
  }

  const handleOpenModal = (mode: 'add' | 'edit' | 'sub', category?: Category) => {
    setModalMode(mode)
    if (mode === 'edit' && category) {
      setSelectedCategory(category)
      setFormData({ name: category.name, slug: category.slug, position: category.position || 0, parent_id: category.parent_id })
    } else if (mode === 'sub' && category) {
      setSelectedCategory(category)
      setFormData({ name: '', slug: '', position: 0, parent_id: category.id })
    } else {
      setSelectedCategory(null)
      setFormData({ name: '', slug: '', position: 0, parent_id: null })
    }
    setIsModalOpen(true)
  }

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const payload = {
        name: formData.name,
        slug: formData.slug || generateSlug(formData.name),
        position: Number(formData.position || 0),
        parent_id: formData.parent_id
      }

      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(modalMode === 'edit' ? { id: selectedCategory?.id, ...payload } : payload)
      })

      const result = await res.json()
      if (!res.ok) throw new Error(result.error || 'Terjadi kesalahan')

      toast.success(modalMode === 'edit' ? 'Kategori berhasil diperbarui' : 'Kategori berhasil ditambahkan')
      setIsModalOpen(false)
      fetchCategories()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (node: Category & { children: any[] }) => {
    const total = totalProducts(node)
    if (total > 0) {
      toast.error(`Kategori "${node.name}" masih berisi ${total} produk. Pindahkan produknya dulu sebelum menghapus.`)
      return
    }
    const id = node.id
    if (!confirm('Apakah Anda yakin ingin menghapus kategori ini? Sub-kategori juga akan terhapus.')) return

    try {
      const res = await fetch(`/api/categories?id=${id}`, { method: 'DELETE' })
      const result = await res.json()
      if (!res.ok) throw new Error(result.error || 'Gagal menghapus kategori')

      toast.success('Kategori berhasil dihapus')
      fetchCategories()
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const treeData = useMemo(() => {
    const map = new Map<string, Category & { children: any[] }>()
    const roots: any[] = []

    categories.forEach(cat => {
      map.set(cat.id, { ...cat, children: [] })
    })

    categories.forEach(cat => {
      if (cat.parent_id && map.has(cat.parent_id)) {
        map.get(cat.parent_id)!.children.push(map.get(cat.id))
      } else {
        roots.push(map.get(cat.id))
      }
    })

    return roots
  }, [categories])

  const filteredTree = useMemo(() => {
    if (!searchQuery) return treeData
    
    const filterNode = (node: any): any | null => {
      const matches = node.name.toLowerCase().includes(searchQuery.toLowerCase())
      const filteredChildren = node.children.map(filterNode).filter(Boolean)
      
      if (matches || filteredChildren.length > 0) {
        return { ...node, children: filteredChildren }
      }
      return null
    }

    return treeData.map(filterNode).filter(Boolean)
  }, [treeData, searchQuery])

  // Jumlah produk termasuk produk di sub-kategori (sama seperti filter katalog)
  function totalProducts(node: { id: string, children: any[] }): number {
    return (productCounts[node.id] || 0) + node.children.reduce((sum, child) => sum + totalProducts(child), 0)
  }

  const CategoryRow = ({ node, level = 0 }: { node: any, level?: number }) => {
    const isExpanded = expandedIds.has(node.id)
    const hasChildren = node.children.length > 0
    const total = totalProducts(node)

    return (
      <>
        <tr className="hover:bg-gray-50/80 transition-colors group">
          <td className="p-4 pl-6">
            <div className="flex items-center" style={{ paddingLeft: `${level * 24}px` }}>
              {hasChildren ? (
                <button 
                  onClick={() => toggleExpand(node.id)}
                  className="p-1 hover:bg-gray-200 rounded mr-2 text-gray-500"
                >
                  {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </button>
              ) : (
                <div className="w-8" />
              )}
              <div className="flex items-center gap-2">
                <span className={`font-medium ${level === 0 ? 'text-gray-900 text-lg' : 'text-gray-700'}`}>
                  {node.name}
                </span>
                {node.is_fixed && (
                  <Badge variant="secondary" className="bg-kulla-emerald-50 text-kulla-emerald-700 border-kulla-emerald-100 flex gap-1 items-center px-1.5 py-0">
                    <Lock size={10} /> Wajib
                  </Badge>
                )}
              </div>
            </div>
          </td>
          <td className="p-4">
            <span className={`font-medium px-2 py-1 rounded text-xs ${total > 0 ? 'bg-kulla-emerald-50 text-kulla-emerald-700' : 'bg-red-50 text-red-500'}`}>
              {total > 0 ? `${total} produk` : 'Kosong'}
            </span>
          </td>
          <td className="p-4">
            <span className="bg-gray-100 text-gray-700 font-medium px-2 py-1 rounded text-xs">
              {node.position || 0}
            </span>
          </td>
          <td className="p-4 text-right pr-6">
            <div className="flex justify-end gap-2">
              {!node.is_fixed && (
                <>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                    onClick={() => handleOpenModal('edit', node)}
                  >
                    <Edit2 size={16} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={() => handleDelete(node)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </>
              )}
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 text-kulla-emerald-600 hover:text-kulla-emerald-700 hover:bg-kulla-emerald-50"
                onClick={() => handleOpenModal('sub', node)}
                title="Tambah Sub-kategori"
              >
                <FolderPlus size={16} />
              </Button>
            </div>
          </td>
        </tr>
        {isExpanded && node.children.map((child: any) => (
          <CategoryRow key={child.id} node={child} level={level + 1} />
        ))}
      </>
    )
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Kategori</h1>
          <p className="text-gray-500 mt-1">Kelola kategori produk dan sub-kategori untuk marketplace KULLA.</p>
        </div>
        <Button 
          onClick={() => handleOpenModal('add')}
          className="bg-kulla-emerald-600 hover:bg-kulla-emerald-700 text-white rounded-xl px-6 py-6 flex gap-2 shadow-lg shadow-kulla-emerald-100 transition-all hover:scale-[1.02]"
        >
          <Plus size={20} />
          Tambah Kategori Baru
        </Button>
      </div>

      <div className="flex gap-4 items-center bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            placeholder="Cari kategori..." 
            className="pl-10 border-gray-100 focus:ring-kulla-emerald-500 rounded-xl bg-gray-50/50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden min-h-[400px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <Loader2 size={40} className="animate-spin mb-4 text-kulla-emerald-600" />
            <p className="font-medium">Memuat kategori...</p>
          </div>
        ) : filteredTree.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <div className="bg-gray-50 p-6 rounded-full mb-4">
              <Search size={32} className="text-gray-300" />
            </div>
            <p className="font-medium text-lg text-gray-900">Tidak ada kategori ditemukan</p>
            <p className="text-sm">Coba kata kunci lain atau tambah kategori baru</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
                  <th className="p-4 pl-6 font-semibold">Nama Kategori</th>
                  <th className="p-4 font-semibold">Produk</th>
                  <th className="p-4 font-semibold">Posisi</th>
                  <th className="p-4 text-right pr-6 font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredTree.map((node) => (
                  <CategoryRow key={node.id} node={node} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Add/Edit/Sub */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">
              {modalMode === 'add' ? 'Tambah Kategori' : modalMode === 'edit' ? 'Edit Kategori' : `Tambah Sub-kategori untuk ${selectedCategory?.name}`}
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              {modalMode === 'edit' ? 'Ubah informasi kategori produk.' : 'Masukkan detail kategori baru.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-700 font-medium">Nama Kategori</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value })
                  if (modalMode !== 'edit') {
                    setFormData(prev => ({ ...prev, name: e.target.value, slug: generateSlug(e.target.value) }))
                  }
                }}
                placeholder="Contoh: Keripik Pisang"
                className="rounded-xl border-gray-200 focus:ring-kulla-emerald-500 h-12"
                required
              />
            </div>
            {modalMode === 'edit' && !categories.some(c => c.parent_id === selectedCategory?.id) && (
              <div className="space-y-2">
                <Label htmlFor="parent_id" className="text-gray-700 font-medium">Induk Kategori</Label>
                <select
                  id="parent_id"
                  value={formData.parent_id || ''}
                  onChange={(e) => setFormData({ ...formData, parent_id: e.target.value || null })}
                  className="w-full rounded-xl border border-gray-200 h-12 px-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-kulla-emerald-500"
                >
                  <option value="">— Kategori Utama (tanpa induk) —</option>
                  {categories
                    .filter(c => !c.parent_id && c.id !== selectedCategory?.id)
                    .map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Hanya kategori utama berstatus Wajib yang tampil di menu header</p>
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="position" className="text-gray-700 font-medium">Urutan Tampilan (Posisi)</Label>
              <Input
                id="position"
                type="number"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: parseInt(e.target.value) || 0 })}
                placeholder="0"
                min="0"
                className="rounded-xl border-gray-200 focus:ring-kulla-emerald-500 h-12"
                required
              />
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Semakin kecil angkanya, semakin tinggi urutannya (mulai dari 0)</p>
            </div>
            <DialogFooter className="pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsModalOpen(false)}
                className="rounded-xl h-12 px-6"
              >
                Batal
              </Button>
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-kulla-emerald-600 hover:bg-kulla-emerald-700 text-white rounded-xl h-12 px-8 min-w-[120px]"
              >
                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : 'Simpan'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

