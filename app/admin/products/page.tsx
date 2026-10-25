'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import { getProducts, getAllCategories, categoryWithChildrenIds, type Product } from '@/lib/products'
import { CategoryPanel, generateSlug } from '@/components/admin/category-panel'
import { Plus, Edit, Trash2, Search, ArrowLeft, Upload, Loader2, X, Check, PencilLine } from 'lucide-react'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'
import { compressAndConvertToWebP } from '@/lib/image-utils'
import Swal from 'sweetalert2'

export default function AdminProductsPage() {
  const [view, setView] = useState<'list' | 'form'>('list')
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isSavingBadge, setIsSavingBadge] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [badges, setBadges] = useState<string[]>(['Premium', 'Terlaris', 'Baru'])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategoryId, setSelectedCategoryId] = useState('')
  const [selectedMainCategory, setSelectedMainCategory] = useState('')

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category_id: '',
    description: '',
    details: '',
    badge: '',
    image_url: '',
    images: [] as string[], // Array of URLs
    is_promo: false,
    promo_price: '',
    is_featured: false,
    video_url: ''
  })
  const [hasVideo, setHasVideo] = useState(false)

  // Quick (inline) edit state
  const [quickEditId, setQuickEditId] = useState<string | null>(null)
  const [isQuickSaving, setIsQuickSaving] = useState(false)
  const [quickData, setQuickData] = useState({ name: '', description: '', main_id: '', category_id: '', price: '' })

  const mainCategories = categories.filter(cat => !cat.parent_id)
  const resolvedMainCategoryId = selectedMainCategory
  const subCategories = resolvedMainCategoryId
    ? categories.filter(cat => cat.parent_id === resolvedMainCategoryId)
    : []

  const handleMainCategoryChange = (value: string) => {
    const nextSubCategories = categories.filter(cat => cat.parent_id === value)
    setSelectedMainCategory(value)
    setFormData(prev => ({
      ...prev,
      category_id: nextSubCategories.length > 0 ? '' : value
    }))
  }

  const handleSubCategoryChange = async (value: string) => {
    if (value === '__NEW__') {
      await handleCreateSubCategory()
      return
    }
    setFormData(prev => ({ ...prev, category_id: value }))
  }

  // Buat sub-kategori langsung dari form produk tanpa pindah halaman
  const handleCreateSubCategory = async () => {
    const parent = categories.find(c => c.id === selectedMainCategory)
    if (!parent) return

    const { value: name } = await Swal.fire({
      title: `Sub-kategori baru di ${parent.name}`,
      input: 'text',
      inputPlaceholder: 'Contoh: Keripik Pisang',
      showCancelButton: true,
      confirmButtonText: 'Buat',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#059669',
      inputValidator: (value) => {
        if (!value?.trim()) return 'Nama sub-kategori tidak boleh kosong!'
        if (categories.some(c => c.slug === generateSlug(value))) return 'Kategori dengan nama ini sudah ada!'
      }
    })
    if (!name) return

    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), slug: generateSlug(name), position: 0, parent_id: parent.id })
      })
      const result = await res.json()
      if (!res.ok || !result.data) throw new Error(result.error || 'Gagal membuat sub-kategori')

      setCategories(prev => [...prev, result.data])
      setFormData(prev => ({ ...prev, category_id: result.data.id }))
      toast.success(`Sub-kategori "${result.data.name}" dibuat`)
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const productCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    products.forEach(p => {
      if (p.category_id) counts[p.category_id] = (counts[p.category_id] || 0) + 1
    })
    return counts
  }, [products])

  // Filter kategori utama juga mencakup produk di sub kategorinya
  const selectedCategoryIds = useMemo(
    () => selectedCategoryId ? categoryWithChildrenIds(categories, selectedCategoryId) : null,
    [categories, selectedCategoryId]
  )

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategoryIds || (!!p.category_id && selectedCategoryIds.includes(p.category_id))
    return matchesSearch && matchesCategory
  })

  // Paginasi tabel
  const PAGE_SIZE = 20
  const [page, setPage] = useState(1)
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pagedProducts = filteredProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  useEffect(() => {
    setPage(1)
  }, [searchQuery, selectedCategoryId])

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const [productsData, categoriesData] = await Promise.all([
        getProducts(),
        getAllCategories()
      ])
      setProducts(productsData)
      setCategories(categoriesData)

      // Fetch dynamic badges
      const { data: siteContent } = await supabase
        .from('site_content')
        .select('*')
        .eq('key', 'product_badges')
        .single()

      if (siteContent && Array.isArray(siteContent.content)) {
        setBadges(siteContent.content)
      }
    } catch (error) {
      toast.error('Gagal mengambil data')
    } finally {
      setIsLoading(false)
    }
  }


  const handleEdit = (product: Product) => {
    setEditId(product.id)

    const selectedProductCategory = categories.find(cat => cat.id === product.category_id)
    const mainCategoryId = selectedProductCategory?.parent_id || product.category_id || ''

    setSelectedMainCategory(mainCategoryId)
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category_id: product.category_id || '',
      description: product.description,
      details: product.details,
      badge: product.badge || '',
      image_url: product.image,
      images: Array.isArray(product.images) ? product.images : [],
      is_promo: product.is_promo || false,
      promo_price: product.promo_price?.toString() || '',
      is_featured: product.is_featured || false,
      video_url: product.video_url || ''
    })
    setHasVideo(!!product.video_url)
    setView('form')
  }

  const resetForm = () => {
    setEditId(null)
    setSelectedMainCategory('')
    setFormData({
      name: '',
      price: '',
      category_id: '',
      description: '',
      details: '',
      badge: '',
      image_url: '',
      images: [],
      is_promo: false,
      promo_price: '',
      is_featured: false,
      video_url: ''
    })
    setHasVideo(false)
  }


  const uploadFile = async (file: File) => {
    setIsUploading(true)
    const toastId = toast.loading('Mengoptimalkan & mengunggah gambar...')
    try {
      // KOMPRESI OTOMATIS: Ke WebP & Di bawah 150KB
      const optimizedFile = await compressAndConvertToWebP(file)
      
      const fileName = `${Math.random()}.${optimizedFile.name.split('.').pop()}`
      const filePath = `product-images/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, optimizedFile)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('products')
        .getPublicUrl(filePath)

      setFormData({ ...formData, image_url: publicUrl })
      toast.success('Gambar berhasil diunggah', { id: toastId })
    } catch (error: any) {
      toast.error('Gagal unggah gambar: ' + error.message, { id: toastId })
      console.error(error)
    } finally {
      setIsUploading(false)
    }
  }

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    await uploadFile(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      toast.error('File harus berupa gambar')
      return
    }
    await uploadFile(file)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.image_url) {
      toast.error('Mohon unggah gambar produk terlebih dahulu')
      return
    }

    setIsSaving(true)
    try {
      const requiresSubCategory = categories.some(cat => cat.parent_id === selectedMainCategory)
      if (requiresSubCategory && !formData.category_id) {
        toast.error('Pilih sub kategori untuk kategori utama yang dipilih')
        setIsSaving(false)
        return
      }

      const selectedCat = categories.find(c => c.id === formData.category_id)
      const selectedMainCat = selectedCat && selectedCat.parent_id
        ? categories.find(c => c.id === selectedCat.parent_id)
        : selectedCat || null

      const payload = {
        id: editId,
        name: formData.name,
        price: parseInt(formData.price),
        category_id: formData.category_id || selectedMainCategory || null,
        category: selectedCat ? selectedCat.name : (selectedMainCat ? selectedMainCat.name : 'Uncategorized'),
        description: formData.description,
        details: formData.details,
        badge: formData.badge || null,
        image: formData.image_url,
        images: formData.images,
        is_promo: formData.is_promo,
        promo_price: formData.promo_price ? parseInt(formData.promo_price) : null,
        is_featured: formData.is_featured,
        // Meta title/description otomatis dari nama & deskripsi produk (lihat app/product/[slug])
        seo_title: null,
        seo_description: null,
        video_url: hasVideo ? formData.video_url : null
      }

      const { data: { session } } = await supabase.auth.getSession()
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(session ? { 'Authorization': `Bearer ${session.access_token}` } : {})
      }

      const res = await fetch('/api/products', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      })

      if (!res.ok) throw new Error('Gagal menyimpan data ke database')

      toast.success(editId ? 'Produk berhasil diperbarui dan tersinkronisasi.' : 'Produk baru berhasil ditambahkan.')

      setView('list')
      resetForm()
      fetchData()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setIsSaving(false)
    }
  }

  const startQuickEdit = (product: Product) => {
    setQuickEditId(product.id)
    const cat = categories.find(c => c.id === product.category_id)
    setQuickData({
      main_id: cat?.parent_id || product.category_id || '',
      name: product.name,
      description: product.description === '-' ? '' : product.description,
      category_id: product.category_id || '',
      price: product.price.toString()
    })
  }

  const cancelQuickEdit = () => {
    setQuickEditId(null)
  }

  const handleQuickSave = async (product: Product) => {
    if (!quickData.name.trim()) {
      toast.error('Nama produk wajib diisi')
      return
    }
    const price = parseInt(quickData.price || '0')
    if (isNaN(price) || price < 0) {
      toast.error('Harga tidak valid')
      return
    }

    setIsQuickSaving(true)
    try {
      // Kirim semua field lama agar field lain tidak tertimpa kosong
      const payload = {
        id: product.id,
        name: quickData.name.trim(),
        price,
        category_id: quickData.category_id || null,
        description: quickData.description.trim() || '-',
        details: product.details,
        badge: product.badge || null,
        image: product.image,
        images: Array.isArray(product.images) ? product.images : [],
        is_promo: product.is_promo || false,
        promo_price: product.promo_price ?? null,
        is_featured: product.is_featured || false,
        seo_title: null,
        seo_description: null,
        video_url: product.video_url || null
      }

      const { data: { session } } = await supabase.auth.getSession()
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(session ? { 'Authorization': `Bearer ${session.access_token}` } : {})
      }

      const res = await fetch('/api/products', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      })
      if (!res.ok) throw new Error('Gagal menyimpan perubahan')

      const categoryName = categories.find(c => c.id === payload.category_id)?.name || 'Uncategorized'
      setProducts(prev => prev.map(p => p.id === product.id
        ? { ...p, name: payload.name, price, description: payload.description, category_id: payload.category_id || undefined, category: categoryName }
        : p
      ))
      setQuickEditId(null)
      toast.success('Produk diperbarui')
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setIsQuickSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Hapus Produk?',
      text: "Data yang dihapus tidak bisa dikembalikan!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal'
    })

    if (!result.isConfirmed) return

    try {
      const { data: { session } } = await supabase.auth.getSession()
      const headers: HeadersInit = session ? { 'Authorization': `Bearer ${session.access_token}` } : {}

      const res = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE',
        headers
      })
      if (!res.ok) throw new Error('Gagal menghapus data')

      toast.success('Produk telah dihapus secara permanen.')
      fetchData()
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  return (
    <div className="space-y-6">
      {view === 'form' ? (
        <div className="space-y-6 max-w-4xl pb-10">
          <button
            onClick={() => { setView('list'); resetForm(); }}
            className="flex items-center gap-2 text-gray-500 hover:text-kulla-emerald-900 transition font-medium"
          >
            <ArrowLeft size={18} /> Kembali ke Tabel
          </button>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">
              {editId ? 'Edit Produk' : 'Tambah Produk Baru'}
            </h2>

            <form className="space-y-6" onSubmit={handleSave}>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Foto Produk *</label>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleUploadImage}
                  accept="image/*"
                  className="hidden"
                />

                {formData.image_url ? (
                  <div className="relative w-full aspect-video sm:aspect-[2/1] rounded-2xl overflow-hidden group bg-gray-100 border border-gray-200">
                    <Image src={formData.image_url} alt="Preview" fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-white text-gray-900 px-4 py-2 rounded-xl font-bold text-sm hover:bg-gray-100 transition"
                      >
                        Ganti Gambar
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, image_url: '' })}
                        className="bg-red-600 text-white p-2 rounded-xl hover:bg-red-700 transition"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300
                      ${isDragging ? 'border-kulla-emerald-500 bg-kulla-emerald-50 scale-[1.02]' : 'border-gray-300 hover:border-kulla-emerald-300 hover:bg-gray-50 bg-white'}
                    `}
                  >
                    {isUploading ? (
                      <Loader2 size={32} className="animate-spin text-kulla-emerald-600 mb-4" />
                    ) : (
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors ${isDragging ? 'bg-kulla-emerald-100' : 'bg-emerald-50'}`}>
                        <Upload size={24} className="text-kulla-emerald-600" />
                      </div>
                    )}
                    <p className="text-gray-900 font-bold mb-1">
                      {isUploading ? 'Sedang mengunggah...' : isDragging ? 'Lepaskan gambar di sini' : 'Klik atau Drag & Drop foto produk'}
                    </p>
                    <p className="text-sm text-gray-500">Format: JPG, PNG. Rekomendasi: 800x800px</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nama Produk *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Contoh: Tas Rotan Motif Dayak"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Harga (Rp) *</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                    placeholder="Contoh: 150000"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Kategori Utama *</label>
                  <select
                    required
                    value={selectedMainCategory}
                    onChange={e => handleMainCategoryChange(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none appearance-none"
                  >
                    <option value="">Pilih kategori utama</option>
                    {mainCategories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Sub Kategori *</label>
                  <select
                    required={subCategories.length > 0}
                    value={subCategories.some(cat => cat.id === formData.category_id) ? formData.category_id : ''}
                    onChange={e => handleSubCategoryChange(e.target.value)}
                    disabled={!selectedMainCategory}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none appearance-none disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <option value="">
                      {selectedMainCategory ? (subCategories.length > 0 ? 'Pilih sub kategori' : 'Tidak ada sub kategori') : 'Pilih kategori utama'}
                    </option>
                    {subCategories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                    {selectedMainCategory && <option value="__NEW__">+ Buat sub-kategori baru…</option>}
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-bold text-gray-700">Label Promosi (Opsional)</label>
                  </div>
                  <select
                    value={formData.badge}
                    onChange={async (e) => {
                      const value = e.target.value
                      if (value === 'ADD_NEW') {
                        const { value: name } = await Swal.fire({
                          title: 'Tambah Label Promosi',
                          input: 'text',
                          inputLabel: 'Label tampil di pojok foto produk. Untuk pengelompokan, gunakan Sub Kategori.',
                          inputPlaceholder: 'Contoh: Limited Edition',
                          showCancelButton: true,
                          confirmButtonColor: '#059669',
                          inputValidator: (value) => {
                            if (!value) return 'Nama label tidak boleh kosong!'
                            if (badges.includes(value)) return 'Label ini sudah ada!'
                            if (categories.some(c => c.name.toLowerCase() === value.trim().toLowerCase())) {
                              return 'Ini nama kategori. Pilih lewat kolom Kategori / Sub Kategori.'
                            }
                          }
                        })

                        if (name) {
                          setIsSavingBadge(true)
                          try {
                            const updatedBadges = [...badges, name]
                            const { error } = await supabase
                              .from('site_content')
                              .upsert({
                                key: 'product_badges',
                                content: updatedBadges,
                                updated_at: new Date().toISOString()
                              })

                            if (error) throw error

                            setBadges(updatedBadges)
                            setFormData({ ...formData, badge: name })
                            toast.success('Badge baru berhasil ditambahkan')
                          } catch (error: any) {
                            toast.error('Gagal menambah badge: ' + error.message)
                          } finally {
                            setIsSavingBadge(false)
                          }
                        } else {
                          setFormData({ ...formData, badge: '' })
                        }
                      } else {
                        setFormData({ ...formData, badge: value })
                      }
                    }}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none appearance-none"
                  >
                    <option value="">Tanpa label</option>
                    {/* Nama kategori bukan label promosi; tetap tampilkan nilai lama produk ini */}
                    {badges
                      .filter(badge => badge === formData.badge || !categories.some(c => c.name.toLowerCase() === badge.toLowerCase()))
                      .map(badge => (
                        <option key={badge} value={badge}>{badge}</option>
                      ))}
                    <option value="ADD_NEW" className="text-kulla-emerald-600 font-bold">+ Tambah Label Baru...</option>
                  </select>
                  <p className="text-[11px] text-gray-400 mt-1.5">Contoh: Baru, Terlaris. Bukan untuk kategori.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="is_promo"
                      checked={formData.is_promo}
                      onChange={e => setFormData({ ...formData, is_promo: e.target.checked })}
                      className="w-5 h-5 rounded border-gray-300 text-kulla-emerald-600 focus:ring-kulla-emerald-500 cursor-pointer"
                    />
                    <label htmlFor="is_promo" className="text-sm font-bold text-gray-700 cursor-pointer text-kulla-emerald-900">Pasang Sebagai Produk Promo</label>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="is_featured"
                      checked={formData.is_featured}
                      onChange={e => setFormData({ ...formData, is_featured: e.target.checked })}
                      className="w-5 h-5 rounded border-gray-300 text-kulla-emerald-600 focus:ring-kulla-emerald-500 cursor-pointer"
                    />
                    <label htmlFor="is_featured" className="text-sm font-bold text-gray-700 cursor-pointer text-kulla-emerald-900">Pasang sebagai Best Seller (Slide Utama)</label>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="has_video"
                      checked={hasVideo}
                      onChange={e => setHasVideo(e.target.checked)}
                      className="w-5 h-5 rounded border-gray-300 text-kulla-emerald-600 focus:ring-kulla-emerald-500 cursor-pointer"
                    />
                    <label htmlFor="has_video" className="text-sm font-bold text-gray-700 cursor-pointer text-kulla-emerald-900">Tambahkan Link Video (YouTube)</label>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  {formData.is_promo && (
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Harga Promo (Rp) *</label>
                      <input
                        type="number"
                        required={formData.is_promo}
                        value={formData.promo_price}
                        onChange={e => setFormData({ ...formData, promo_price: e.target.value })}
                        placeholder="Contoh: 125000"
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
                      />
                    </div>
                  )}

                  {hasVideo && (
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Link Video YouTube *</label>
                      <input
                        type="url"
                        required={hasVideo}
                        value={formData.video_url}
                        onChange={e => setFormData({ ...formData, video_url: e.target.value })}
                        placeholder="https://www.youtube.com/watch?v=..."
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Singkat *</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Penjelasan singkat untuk kartu produk..."
                  className="w-full h-20 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Spesifikasi Detail (Untuk Halaman Produk)</label>
                <textarea
                  value={formData.details}
                  onChange={e => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Bahan, ukuran, garansi, dll..."
                  className="w-full h-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none resize-none"
                ></textarea>
              </div>

              {/* Gallery Section */}
              <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-kulla-emerald-900">Galeri Foto Produk</h3>
                    <p className="text-xs text-gray-500">Tambahkan hingga 5 foto tambahan untuk detail produk.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.multiple = true;
                      input.accept = 'image/*';
                      input.onchange = async (e: any) => {
                        const files = Array.from(e.target.files as FileList);
                        if (files.length === 0) return;

                        setIsUploading(true);
                        const newImages = [...formData.images];

                        for (const file of files) {
                          try {
                            const fileExt = file.name.split('.').pop();
                            const fileName = `${Math.random()}.${fileExt}`;
                            const filePath = `product-gallery/${fileName}`;

                            const { error: uploadError } = await supabase.storage
                              .from('products')
                              .upload(filePath, file);

                            if (uploadError) throw uploadError;

                            const { data: { publicUrl } } = supabase.storage
                              .from('products')
                              .getPublicUrl(filePath);

                            newImages.push(publicUrl);
                          } catch (err) {
                            toast.error(`Gagal unggah ${file.name}`);
                          }
                        }

                        setFormData({ ...formData, images: newImages });
                        setIsUploading(false);
                        toast.success(`${files.length} foto ditambahkan ke galeri`);
                      };
                      input.click();
                    }}
                    className="flex items-center gap-2 bg-white border border-gray-200 text-kulla-emerald-800 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-100 transition shadow-sm"
                  >
                    <Plus size={16} /> Tambah Foto
                  </button>
                </div>

                {formData.images.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                    {formData.images.map((url, idx) => (
                      <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group border border-gray-200 shadow-sm bg-white">
                        <Image src={url} alt={`Gallery ${idx}`} fill className="object-cover" />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = formData.images.filter((_, i) => i !== idx);
                            setFormData({ ...formData, images: updated });
                          }}
                          className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition shadow-lg"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                    {isUploading && (
                      <div className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center bg-white/50">
                        <Loader2 size={24} className="animate-spin text-kulla-emerald-600" />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-3xl bg-white/50">
                    <p className="text-sm text-gray-400 font-medium">Belum ada foto galeri.</p>
                  </div>
                )}
              </div>

              <div className="flex gap-4 pt-6 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => { setView('list'); resetForm(); }}
                  className="px-8 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSaving || isUploading}
                  className="flex items-center gap-2 px-8 py-3 bg-kulla-emerald-800 text-white rounded-xl font-bold hover:bg-kulla-emerald-900 transition shadow-lg shadow-kulla-emerald-900/20 disabled:opacity-50"
                >
                  {isSaving && <Loader2 size={18} className="animate-spin" />}
                  {isSaving ? 'Menyimpan...' : (editId ? 'Perbarui Produk' : 'Simpan Produk')}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Manajemen Produk</h1>
              <p className="text-gray-500 mt-1">Kelola produk dan kategorinya dalam satu tempat.</p>
            </div>
            <button onClick={() => { resetForm(); setView('form'); }} className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-kulla-emerald-900 transition">
              <Plus size={18} />
              Tambah Produk
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 items-start">
          <CategoryPanel
            categories={categories}
            productCounts={productCounts}
            totalProducts={products.length}
            selectedId={selectedCategoryId}
            onSelect={setSelectedCategoryId}
            onChanged={fetchData}
          />

          <div className="flex-1 min-w-0 w-full space-y-6">
          {/* Controls */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Cari nama produk..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-kulla-emerald-500"
              />
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[400px]">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <Loader2 size={40} className="animate-spin mb-4 text-kulla-emerald-600" />
                <p className="font-medium">Memuat data produk...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <p className="font-medium">Belum ada produk. Silahkan tambah produk baru.</p>
              </div>
            ) : (
              <div className="overflow-auto max-h-[calc(100vh-12rem)]">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
                      <th className="p-4 font-semibold w-[34%] min-w-[280px]">Foto & Info Produk</th>
                      <th className="p-4 font-semibold w-[17%] whitespace-nowrap">Kategori</th>
                      <th className="p-4 font-semibold w-[19%] whitespace-nowrap">Sub Kategori</th>
                      <th className="p-4 font-semibold w-[15%] whitespace-nowrap">Harga</th>
                      <th className="p-4 font-semibold text-right w-[15%]">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {pagedProducts.map((product) => quickEditId === product.id ? (
                      <tr
                        key={product.id}
                        className="bg-blue-50/40"
                        onKeyDown={e => {
                          if (e.key === 'Escape') cancelQuickEdit()
                          if (e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'TEXTAREA') handleQuickSave(product)
                        }}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-4">
                            <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200 shadow-sm">
                              <Image src={product.image} alt={product.name} fill className="object-cover" />
                            </div>
                            <div className="flex-1 space-y-1.5 min-w-[180px]">
                              <input
                                autoFocus
                                value={quickData.name}
                                onChange={e => setQuickData({ ...quickData, name: e.target.value })}
                                placeholder="Nama produk"
                                className="w-full px-3 py-1.5 text-sm font-bold border border-gray-200 rounded-lg focus:outline-none focus:border-kulla-emerald-500 bg-white"
                              />
                              <input
                                value={quickData.description}
                                onChange={e => setQuickData({ ...quickData, description: e.target.value })}
                                placeholder="Deskripsi singkat"
                                className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-kulla-emerald-500 bg-white"
                              />
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <select
                            value={quickData.main_id}
                            onChange={e => setQuickData({ ...quickData, main_id: e.target.value, category_id: e.target.value })}
                            className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-kulla-emerald-500 bg-white"
                          >
                            <option value="">Uncategorized</option>
                            {mainCategories.map(main => (
                              <option key={main.id} value={main.id}>{main.name}</option>
                            ))}
                          </select>
                        </td>
                        <td className="p-4">
                          {(() => {
                            const subs = categories.filter(c => c.parent_id === quickData.main_id)
                            return subs.length > 0 ? (
                              <select
                                value={quickData.category_id === quickData.main_id ? '' : quickData.category_id}
                                onChange={e => setQuickData({ ...quickData, category_id: e.target.value || quickData.main_id })}
                                className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-kulla-emerald-500 bg-white"
                              >
                                <option value="">Tanpa sub kategori</option>
                                {subs.map(sub => <option key={sub.id} value={sub.id}>{sub.name}</option>)}
                              </select>
                            ) : (
                              <span className="text-[11px] text-gray-400 italic">Tidak ada sub kategori</span>
                            )
                          })()}
                        </td>
                        <td className="p-4">
                          <div className="relative w-36">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">Rp</span>
                            <input
                              type="number"
                              min={0}
                              value={quickData.price}
                              onChange={e => setQuickData({ ...quickData, price: e.target.value })}
                              className="w-full pl-9 pr-3 py-1.5 text-sm font-bold text-kulla-gold-600 border border-gray-200 rounded-lg focus:outline-none focus:border-kulla-emerald-500 bg-white"
                            />
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleQuickSave(product)}
                              disabled={isQuickSaving}
                              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition disabled:opacity-50"
                              title="Simpan (Enter)"
                            >
                              {isQuickSaving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                            </button>
                            <button
                              onClick={cancelQuickEdit}
                              disabled={isQuickSaving}
                              className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition disabled:opacity-50"
                              title="Batal (Esc)"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-4">
                            <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200 shadow-sm">
                              <Image src={product.image} alt={product.name} fill className="object-cover" />
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 text-sm mb-0.5">{product.name}</p>
                              <p className="text-xs text-gray-500 line-clamp-1 max-w-[200px]">{product.description}</p>
                            </div>
                          </div>
                        </td>
                        {(() => {
                          const cat = categories.find(c => c.id === product.category_id)
                          const parent = cat?.parent_id ? categories.find(c => c.id === cat.parent_id) : null
                          return (
                            <>
                              <td className="p-4 text-sm text-gray-600">
                                <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                                  {parent ? parent.name : product.category}
                                </span>
                              </td>
                              <td className="p-4 text-sm text-gray-600">
                                {parent ? (
                                  <span className="bg-kulla-emerald-50 text-kulla-emerald-800 border border-kulla-emerald-100 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                                    {cat.name}
                                  </span>
                                ) : (
                                  <span className="text-gray-300">—</span>
                                )}
                              </td>
                            </>
                          )
                        })()}
                        <td className="p-4 text-sm font-bold text-kulla-gold-600 whitespace-nowrap">
                          Rp {product.price.toLocaleString('id-ID')}
                        </td>
                        <td className="p-4">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => startQuickEdit(product)}
                              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition"
                              title="Edit Cepat"
                            >
                              <PencilLine size={16} />
                            </button>
                            <button
                              onClick={() => handleEdit(product)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                              title="Edit Lengkap"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(product.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Hapus"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredProducts.length === 0 ? (
                  <p className="p-10 text-center text-sm text-gray-500">Tidak ada produk yang cocok dengan pencarian/filter.</p>
                ) : (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-4 border-t border-gray-100 text-sm text-gray-600">
                    <span>
                      Menampilkan <b>{(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filteredProducts.length)}</b> dari <b>{filteredProducts.length}</b> produk
                    </span>
                    {totalPages > 1 && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setPage(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          Sebelumnya
                        </button>
                        <span className="px-2 font-semibold">{currentPage} / {totalPages}</span>
                        <button
                          onClick={() => setPage(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          Berikutnya
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
          </div>
          </div>
        </div>
      )}
    </div>
  )
}


