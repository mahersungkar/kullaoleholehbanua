# KULLA - Marketplace Oleh-Oleh Kalimantan

Marketplace modern untuk oleh-oleh khas Kalimantan dengan checkout via WhatsApp.

## Fitur Utama

- ✨ **Katalog Produk**: Berlian, aksesoris, kerupuk amplang, kopi premium, dan souvenir autentik Kalimantan
- 🛒 **Keranjang Belanja**: Manajemen cart dengan penyimpanan lokal (localStorage)
- 📱 **WhatsApp Checkout**: Checkout mudah langsung via WhatsApp
- 🎨 **Desain Modern**: Tema Hijau & Coklat yang elegan dan profesional
- 📦 **Responsive**: Fully responsive untuk mobile, tablet, dan desktop
- ⚡ **Fast**: Built with Next.js 16 dan Tailwind CSS

## Teknologi yang Digunakan

- **Framework**: Next.js 16 (App Router)
- **UI Framework**: Tailwind CSS
- **State Management**: React Context API
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image component
- **Storage**: Browser localStorage untuk cart persistence

## Instalasi & Setup

### Persyaratan
- Node.js 18+ 
- npm, yarn, atau pnpm

### Langkah-Langkah

1. **Clone atau Download Project**
```bash
git clone <repo-url>
cd kulla-marketplace
```

2. **Install Dependencies**
```bash
npm install
# atau
pnpm install
# atau
yarn install
```

3. **Setup WhatsApp Number** ⚠️ PENTING
   - Buka file `/lib/whatsapp.ts`
   - Ganti `WHATSAPP_NUMBER` dengan nomor WhatsApp bisnis Anda
   - Format: `'62812345678'` (tanpa tanda +)
   ```typescript
   export const WHATSAPP_NUMBER = 'YOUR_WHATSAPP_NUMBER_HERE'
   ```

4. **Jalankan Development Server**
```bash
npm run dev
# atau
pnpm dev
# atau
yarn dev
```

5. **Buka di Browser**
   - Akses `http://localhost:3000`

## Struktur Project

```
kulla-marketplace/
├── app/
│   ├── page.tsx                 # Home page dengan katalog
│   ├── cart/
│   │   └── page.tsx             # Halaman keranjang belanja
│   ├── product/
│   │   └── [id]/
│   │       └── page.tsx         # Halaman detail produk
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles & theme
├── components/
│   ├── header.tsx               # Header component
│   ├── footer.tsx               # Footer component
│   ├── product-card.tsx         # Product card component
│   └── cart-item.tsx            # Cart item component
├── context/
│   └── cart-context.tsx         # Cart state management
├── lib/
│   ├── products.ts              # Product data & functions
│   └── whatsapp.ts              # WhatsApp integration
└── tailwind.config.ts           # Tailwind configuration
```

## Fitur Lengkap

### 1. Homepage
- Hero section yang bold dan menarik
- Category filter sticky navigation
- Grid product catalog dengan 4 kolom (desktop)
- CTA section untuk mendorong pembelian

### 2. Product Catalog
- Menampilkan semua produk dari berbagai kategori:
  - Berlian & Aksesoris
  - Oleh-Oleh Makanan (Kerupuk, Amplang)
  - Kopi Premium
  - Souvenir (Batik, Boneka, Tas, Patung)
- Product card dengan gambar, harga, dan tombol tambah ke keranjang
- Kategori dapat di-filter dengan sticky navigation

### 3. Product Detail
- Tampilan detail lengkap produk
- Harga dan deskripsi detail
- Tombol "Tambah ke Keranjang" dan "Lihat Keranjang"
- Related products dari kategori yang sama
- Breadcrumb navigation

### 4. Shopping Cart
- Lihat semua item di keranjang
- Ubah jumlah item (plus/minus)
- Hapus item dari keranjang
- Ringkasan harga (subtotal, pajak 10%, total)
- Form data pelanggan (nama, WhatsApp, alamat)
- Catatan tambahan untuk pesanan

### 5. WhatsApp Checkout
- Checkout langsung via WhatsApp
- Format pesan otomatis dengan rincian lengkap
- Termasuk data pelanggan dan ringkasan pesanan
- Pembukaan WhatsApp Web/Mobile otomatis

## Tema & Desain

### Warna Brand KULLA
- **Dark Green**: `#2D5016` - Warna utama, profesional
- **Green**: `#4A7C2C` - Aksen
- **Light Green**: `#6BA63B` - Hover states
- **Brown**: `#8B6F47` - Warna sekunder, hangat
- **Light Brown**: `#B8956A` - Aksen brown
- **Cream**: `#F5F1E8` - Background, kontras
- **Off-white**: `#FFFAF0` - Background utama

### Typography
- Font: Geist (system sans-serif)
- Heading: Font Black (font-black)
- Body: Font Semibold/Bold

## Deployment

### Deploy ke Vercel (Recommended)

1. Push project ke GitHub
2. Masuk ke [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select repository
5. Deploy!

**Jangan lupa:** Setelah deploy, update WhatsApp number di file `lib/whatsapp.ts` dan push kembali.

## Customization

### Mengubah Produk
Edit file `/lib/products.ts` untuk menambah/mengubah produk:

```typescript
export const PRODUCTS: Product[] = [
  {
    id: 'unique-id',
    name: 'Nama Produk',
    category: 'Kategori',
    price: 50000,
    image: 'https://image-url.com/image.jpg',
    description: 'Deskripsi singkat',
    details: 'Detail lengkap produk',
  },
  // ... produk lainnya
]
```

### Mengubah WhatsApp Number
Edit `/lib/whatsapp.ts`:
```typescript
export const WHATSAPP_NUMBER = '62YOUR_ACTUAL_NUMBER'
```

### Mengubah Tema Warna
Edit `/tailwind.config.ts`:
```typescript
colors: {
  'kulla-dark-green': '#2D5016',
  // ... warna lainnya
}
```

## Performance Optimization

- Image optimization dengan Next.js Image component
- CSS Tailwind (minimal CSS bundle)
- Lazy loading untuk product images
- localStorage untuk cart persistence (no server calls)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Build Error
```bash
npm run build
# Jika ada error, coba:
rm -rf .next node_modules
npm install
npm run build
```

### Cart tidak menyimpan
- Pastikan localStorage tidak disabled di browser
- Cek console untuk error messages
- Clear browser cache dan refresh

### WhatsApp tidak membuka
- Verifikasi nomor WhatsApp format benar (tanpa +)
- Pastikan di mobile phone atau WhatsApp Web sudah login
- Test dengan format: `6281234567890`

## Support & Contact

Untuk dukungan atau pertanyaan:
- Email: info@kulla.co.id
- WhatsApp: +62-812-345-6789
- Lokasi: Banjarmasin, Kalimantan Selatan

## License

MIT License - feel free to use for your business

---

**Made with ❤️ for Kalimantan**
