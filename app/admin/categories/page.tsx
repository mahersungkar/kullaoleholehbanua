import { redirect } from 'next/navigation'

// Kategori kini dikelola dari panel kiri di halaman Manajemen Produk
export default function AdminCategoriesPage() {
  redirect('/admin/products')
}
