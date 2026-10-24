'use client'

import { useState, useMemo, useEffect } from 'react'
import { ChevronRight, ChevronDown, Lock, Edit2, Trash2, FolderPlus, Plus, Settings2, Check, Loader2, Layers } from 'lucide-react'
import { toast } from 'sonner'
import Swal from 'sweetalert2'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { sortMainCategories, type Category } from '@/lib/products'

export const generateSlug = (name: string) =>
  name.trim().toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')

interface CategoryPanelProps {
  categories: Category[]
  /** Jumlah produk per category_id (tanpa sub-kategori) */
  productCounts: Record<string, number>
  totalProducts: number
  selectedId: string
  onSelect: (id: string) => void
  onChanged: () => void
}

type ModalMode = 'add' | 'edit' | 'sub'

export function CategoryPanel({ categories, productCounts, totalProducts, selectedId, onSelect, onChanged }: CategoryPanelProps) {
  const [isManaging, setIsManaging] = useState(false)
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
  const [isOpenMobile, setIsOpenMobile] = useState(false)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<ModalMode>('add')
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState({ name: '', position: 0, parent_id: null as string | null })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const mainCategories = useMemo(() => sortMainCategories(categories), [categories])
  const childrenOf = (id: string) => categories.filter(c => c.parent_id === id)

  // Jumlah produk termasuk sub-kategori (sama seperti filter katalog)
  const countFor = (id: string) =>
    (productCounts[id] || 0) + childrenOf(id).reduce((sum, child) => sum + (productCounts[child.id] || 0), 0)

  // Buka otomatis induk dari kategori yang sedang dipilih
  useEffect(() => {
    const selected = categories.find(c => c.id === selectedId)
    if (selected?.parent_id) {
      setExpandedIds(prev => prev.has(selected.parent_id!) ? prev : new Set(prev).add(selected.parent_id!))
    }
  }, [selectedId, categories])

  const toggleExpand = (id: string) => {
    const next = new Set(expandedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setExpandedIds(next)
  }

  const selectCategory = (id: string) => {
    onSelect(id)
    setIsOpenMobile(false)
  }

  const openModal = (mode: ModalMode, category?: Category) => {
    setModalMode(mode)
    setSelectedCategory(category || null)
    if (mode === 'edit' && category) {
      setFormData({ name: category.name, position: category.position || 0, parent_id: category.parent_id || null })
    } else {
      setFormData({ name: '', position: 0, parent_id: mode === 'sub' && category ? category.id : null })
    }
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const name = formData.name.trim()
    const slug = modalMode === 'edit' && selectedCategory ? selectedCategory.slug : generateSlug(name)
    if (!slug) {
      toast.error('Nama kategori tidak valid')
      return
    }
    if (modalMode !== 'edit' && categories.some(c => c.slug === slug)) {
      toast.error(`Kategori dengan nama "${name}" sudah ada`)
      return
    }

    setIsSubmitting(true)
    try {
      const payload = { name, slug, position: Number(formData.position || 0), parent_id: formData.parent_id }
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(modalMode === 'edit' ? { id: selectedCategory?.id, ...payload } : payload)
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.error || 'Terjadi kesalahan')

      toast.success(modalMode === 'edit' ? 'Kategori berhasil diperbarui' : 'Kategori berhasil ditambahkan')
      if (formData.parent_id) setExpandedIds(prev => new Set(prev).add(formData.parent_id!))
      setIsModalOpen(false)
      onChanged()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (category: Category) => {
    const total = countFor(category.id)
    if (total > 0) {
      toast.error(`"${category.name}" masih berisi ${total} produk. Pindahkan produknya dulu sebelum menghapus.`)
      return
    }

    const subs = childrenOf(category.id)
    const result = await Swal.fire({
      title: 'Hapus Kategori?',
      text: subs.length > 0
        ? `"${category.name}" beserta ${subs.length} sub-kategorinya akan dihapus.`
        : `"${category.name}" akan dihapus.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal'
    })
    if (!result.isConfirmed) return

    try {
      const res = await fetch(`/api/categories?id=${category.id}`, { method: 'DELETE' })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Gagal menghapus kategori')
      toast.success('Kategori berhasil dihapus')
      if (selectedId === category.id) onSelect('')
      onChanged()
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const CountBadge = ({ count }: { count: number }) => (
    <span className={`ml-auto text-[11px] font-bold tabular-nums ${count > 0 ? 'text-gray-400' : 'text-red-400'}`}>
      {count}
    </span>
  )

  const ManageActions = ({ category, isMain }: { category: Category, isMain: boolean }) => (
    <div className="flex items-center gap-0.5 ml-1 shrink-0">
      {isMain && (
        <button onClick={() => openModal('sub', category)} className="p-1 rounded text-kulla-emerald-600 hover:bg-kulla-emerald-50" title="Tambah sub-kategori">
          <FolderPlus size={14} />
        </button>
      )}
      {!category.is_fixed && (
        <>
          <button onClick={() => openModal('edit', category)} className="p-1 rounded text-blue-600 hover:bg-blue-50" title="Edit">
            <Edit2 size={14} />
          </button>
          <button onClick={() => handleDelete(category)} className="p-1 rounded text-red-600 hover:bg-red-50" title="Hapus">
            <Trash2 size={14} />
          </button>
        </>
      )}
    </div>
  )

  const rowClass = (active: boolean) =>
    `flex-1 min-w-0 flex items-center gap-2 px-2 py-1.5 rounded-lg text-left text-sm transition-colors ${
      active ? 'bg-kulla-emerald-50 text-kulla-emerald-800 font-bold' : 'text-gray-700 hover:bg-gray-50'
    }`

  const selectedName = categories.find(c => c.id === selectedId)?.name || 'Semua Produk'
  const hasChildren = selectedCategory ? childrenOf(selectedCategory.id).length > 0 : false

  return (
    <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-24 self-start">
      {/* Mobile: tombol pembuka panel */}
      <button
        onClick={() => setIsOpenMobile(!isOpenMobile)}
        className="lg:hidden w-full flex items-center justify-between bg-white px-4 py-3 rounded-2xl border border-gray-100 shadow-sm text-sm"
      >
        <span className="flex items-center gap-2 text-gray-500">
          <Layers size={16} /> Kategori: <b className="text-kulla-emerald-800">{selectedName}</b>
        </span>
        <ChevronDown size={16} className={`text-gray-400 transition-transform ${isOpenMobile ? 'rotate-180' : ''}`} />
      </button>

      <div className={`${isOpenMobile ? 'block mt-2' : 'hidden'} lg:block bg-white rounded-2xl border border-gray-100 shadow-sm p-3`}>
        <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-gray-100">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-500">Kategori</h2>
          {isManaging && (
            <button onClick={() => openModal('add')} className="flex items-center gap-1 text-xs font-bold text-kulla-emerald-700 hover:text-kulla-emerald-900">
              <Plus size={14} /> Kategori Utama
            </button>
          )}
        </div>

        <div className="space-y-0.5 max-h-[60vh] lg:max-h-[calc(100vh-16rem)] overflow-y-auto pr-1">
          <div className="flex items-center pl-6">
            <button onClick={() => selectCategory('')} className={rowClass(selectedId === '')}>
              <span className="truncate">Semua Produk</span>
              <CountBadge count={totalProducts} />
            </button>
          </div>

          {mainCategories.map(main => {
            const subs = childrenOf(main.id)
            const isExpanded = expandedIds.has(main.id)
            return (
              <div key={main.id}>
                <div className="flex items-center">
                  {subs.length > 0 ? (
                    <button onClick={() => toggleExpand(main.id)} className="w-6 h-6 flex items-center justify-center rounded text-gray-400 hover:bg-gray-100 shrink-0">
                      {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                  ) : (
                    <span className="w-6 shrink-0" />
                  )}
                  <button onClick={() => selectCategory(main.id)} className={rowClass(selectedId === main.id)}>
                    <span className="truncate">{main.name}</span>
                    {main.is_fixed && <Lock size={11} className="text-gray-300 shrink-0" />}
                    <CountBadge count={countFor(main.id)} />
                  </button>
                  {isManaging && <ManageActions category={main} isMain />}
                </div>

                {isExpanded && subs.map(sub => (
                  <div key={sub.id} className="flex items-center pl-6">
                    <button onClick={() => selectCategory(sub.id)} className={`${rowClass(selectedId === sub.id)} pl-4 border-l border-gray-100 rounded-l-none`}>
                      <span className="truncate">{sub.name}</span>
                      <CountBadge count={productCounts[sub.id] || 0} />
                    </button>
                    {isManaging && <ManageActions category={sub} isMain={false} />}
                  </div>
                ))}
              </div>
            )
          })}
        </div>

        <button
          onClick={() => setIsManaging(!isManaging)}
          className={`mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
            isManaging ? 'bg-kulla-emerald-800 text-white hover:bg-kulla-emerald-900' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
          }`}
        >
          {isManaging ? <><Check size={14} /> Selesai</> : <><Settings2 size={14} /> Kelola Kategori</>}
        </button>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">
              {modalMode === 'add' ? 'Tambah Kategori Utama' : modalMode === 'edit' ? 'Edit Kategori' : `Tambah Sub-kategori untuk ${selectedCategory?.name}`}
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              {modalMode === 'add'
                ? 'Kategori utama baru tampil di katalog. Menu header hanya menampilkan kategori Wajib.'
                : modalMode === 'edit' ? 'Ubah informasi kategori produk.' : 'Masukkan nama sub-kategori baru.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            <div className="space-y-2">
              <Label htmlFor="category-name" className="text-gray-700 font-medium">Nama Kategori</Label>
              <Input
                id="category-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Contoh: Keripik Pisang"
                className="rounded-xl border-gray-200 focus:ring-kulla-emerald-500 h-12"
                required
              />
            </div>
            {modalMode === 'edit' && !hasChildren && (
              <div className="space-y-2">
                <Label htmlFor="category-parent" className="text-gray-700 font-medium">Induk Kategori</Label>
                <select
                  id="category-parent"
                  value={formData.parent_id || ''}
                  onChange={(e) => setFormData({ ...formData, parent_id: e.target.value || null })}
                  className="w-full rounded-xl border border-gray-200 h-12 px-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-kulla-emerald-500"
                >
                  <option value="">— Kategori Utama (tanpa induk) —</option>
                  {mainCategories
                    .filter(c => c.id !== selectedCategory?.id)
                    .map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="category-position" className="text-gray-700 font-medium">Urutan Tampilan (Posisi)</Label>
              <Input
                id="category-position"
                type="number"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: parseInt(e.target.value) || 0 })}
                min="0"
                className="rounded-xl border-gray-200 focus:ring-kulla-emerald-500 h-12"
              />
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Semakin kecil angkanya, semakin tinggi urutannya (mulai dari 0)</p>
            </div>
            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="rounded-xl h-12 px-6">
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
    </aside>
  )
}
