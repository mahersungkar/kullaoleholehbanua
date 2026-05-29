'use client'

import { useState, useEffect, useRef } from 'react'
import { getProducts, getAllCategories, type Product } from '@/lib/products'
import { Plus, Edit, Trash2, Search, ArrowLeft, Upload, Loader2, X } from 'lucide-react'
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
  const [selectedCategory, setSelectedCategory] = useState('')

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
    seo_title: '',
    seo_description: '',
    video_url: ''
  })
  const [hasVideo, setHasVideo] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === '' || p.category === selectedCategory
    return matchesSearch && matchesCategory
  })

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
      seo_title: product.seo_title || '',
      seo_description: product.seo_description || '',
      video_url: product.video_url || ''
    })
    setHasVideo(!!product.video_url)
    setView('form')
  }

  const resetForm = () => {
    setEditId(null)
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
      seo_title: '',
      seo_description: '',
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
      const selectedCat = categories.find(c => c.id === formData.category_id)

      const payload = {
        id: editId,
        name: formData.name,
        price: parseInt(formData.price),
        category_id: formData.category_id,
        category: selectedCat ? selectedCat.name : 'Uncategorized',
        description: formData.description,
        details: formData.details,
        badge: formData.badge || null,
        image: formData.image_url,
        images: formData.images,
        is_promo: formData.is_promo,
        promo_price: formData.promo_price ? parseInt(formData.promo_price) : null,
        is_featured: formData.is_featured,
        seo_title: formData.seo_title,
        seo_description: formData.seo_description,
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

      await Swal.fire({
        title: 'Berhasil!',
        text: editId ? 'Produk berhasil diperbarui dan tersinkronisasi.' : 'Produk baru berhasil ditambahkan.',
        icon: 'success',
        confirmButtonColor: '#059669' // kulla-emerald-600
      })

      setView('list')
      resetForm()
      fetchData()
    } catch (error: any) {
      Swal.fire('Gagal!', error.message, 'error')
    } finally {
      setIsSaving(false)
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

      await Swal.fire({
        title: 'Terhapus!',
        text: 'Produk telah dihapus secara permanen.',
        icon: 'success',
        confirmButtonColor: '#059669'
      })
      fetchData()
    } catch (error: any) {
      Swal.fire('Gagal!', error.message, 'error')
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Pilih Kategori *</label>
                  <select
                    required
                    value={formData.category_id}
                    onChange={e => setFormData({ ...formData, category_id: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-kulla-emerald-500 focus:outline-none appearance-none"
                  >
                    <option value="">Pilih...</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-bold text-gray-700">Badge Khusus (Opsional)</label>
                  </div>
                  <select
                    value={formData.badge}
                    onChange={async (e) => {
                      const value = e.target.value
                      if (value === 'ADD_NEW') {
                        const { value: name } = await Swal.fire({
                          title: 'Tambah Badge Baru',
                          input: 'text',
                          inputLabel: 'Masukkan nama badge',
                          inputPlaceholder: 'Contoh: Limited Edition',
                          showCancelButton: true,
                          confirmButtonColor: '#059669',
                          inputValidator: (value) => {
                            if (!value) return 'Nama badge tidak boleh kosong!'
                            if (badges.includes(value)) return 'Badge ini sudah ada!'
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
                    <option value="">Tidak ada badge</option>
                    {badges.map(badge => (
                      <option key={badge} value={badge}>{badge}</option>
                    ))}
                    <option value="ADD_NEW" className="text-kulla-emerald-600 font-bold">+ Tambah Badge Baru...</option>
                  </select>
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

              {/* SEO Section */}
              <div className="p-6 bg-blue-50/30 rounded-2xl border border-blue-100/50 space-y-4">
                <h3 className="text-sm font-black text-blue-900 uppercase tracking-widest flex items-center gap-2">
                  <Search size={16} /> SEO Optimization
                </h3>
                <div>
                  <label className="block text-xs font-bold text-blue-700 mb-1 uppercase">Meta Title</label>
                  <input
                    type="text"
                    value={formData.seo_title}
                    onChange={e => setFormData({ ...formData, seo_title: e.target.value })}
                    placeholder="Judul yang muncul di Google..."
                    className="w-full px-4 py-2.5 bg-white border border-blue-200 rounded-xl focus:border-blue-500 focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-blue-700 mb-1 uppercase">Meta Description</label>
                  <textarea
                    value={formData.seo_description}
                    onChange={e => setFormData({ ...formData, seo_description: e.target.value })}
                    placeholder="Deskripsi singkat untuk hasil pencarian Google..."
                    className="w-full h-20 px-4 py-2.5 bg-white border border-blue-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none text-sm"
                  ></textarea>
                </div>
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
              <p className="text-gray-500 mt-1">Kelola katalog produk secara real-time.</p>
            </div>
            <button onClick={() => { resetForm(); setView('form'); }} className="flex items-center gap-2 bg-kulla-emerald-800 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-kulla-emerald-900 transition">
              <Plus size={18} />
              Tambah Produk
            </button>
          </div>

          {/* Controls */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4 justify-between">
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
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-kulla-emerald-500 bg-white"
              >
                <option value="">Semua Kategori</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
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
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600">
                      <th className="p-4 font-semibold">Foto & Info Produk</th>
                      <th className="p-4 font-semibold">Kategori</th>
                      <th className="p-4 font-semibold">Harga</th>
                      <th className="p-4 font-semibold text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredProducts.map((product) => (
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
                        <td className="p-4 text-sm text-gray-600">
                          <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold">
                            {product.category}
                          </span>
                        </td>
                        <td className="p-4 text-sm font-bold text-kulla-gold-600">
                          Rp {product.price.toLocaleString('id-ID')}
                        </td>
                        <td className="p-4">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleEdit(product)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                              title="Edit"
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
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}


