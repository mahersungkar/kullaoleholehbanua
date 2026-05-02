# KULLA Marketplace - Quick Start Guide

## 5 Menit Setup

### 1. Install Dependencies (1 menit)
```bash
npm install
# atau
pnpm install
```

### 2. Setup WhatsApp Number (1 menit)
Buka `/lib/whatsapp.ts`, ganti:
```typescript
export const WHATSAPP_NUMBER = '62YOUR_NUMBER_HERE'
```

### 3. Jalankan Dev Server (1 menit)
```bash
npm run dev
```

### 4. Buka di Browser (30 detik)
```
http://localhost:3000
```

### 5. Test Checkout (1.5 menit)
- Klik produk → Tambah ke keranjang
- Buka /cart
- Isi nama, WhatsApp, alamat
- Klik "Checkout via WhatsApp"
- Verifikasi pesan di WhatsApp

**Selesai!** ✅

---

## File Penting

| File | Fungsi | Edit Kapan |
|------|--------|-----------|
| `/lib/whatsapp.ts` | WhatsApp config | Setup pertama |
| `/lib/products.ts` | Data produk | Tambah/edit produk |
| `/tailwind.config.ts` | Warna tema | Ubah brand colors |
| `/components/header.tsx` | Header | Ubah logo/menu |
| `/components/footer.tsx` | Footer | Ubah kontak |

---

## Struktur Folder Cepat

```
app/
├── page.tsx          👈 Homepage
├── cart/
│   └── page.tsx      👈 Keranjang
└── product/
    └── [id]/
        └── page.tsx  👈 Detail produk

components/
├── header.tsx        👈 Header
├── footer.tsx        👈 Footer
├── product-card.tsx  👈 Kartu produk
└── cart-item.tsx     👈 Item keranjang

lib/
├── products.ts       👈 List produk
└── whatsapp.ts       👈 WhatsApp integration

context/
└── cart-context.tsx  👈 Cart state
```

---

## Customization Cepat

### Ubah Logo/Brand Name
**File**: `/components/header.tsx`
```tsx
<span className="font-black text-2xl">KULLA</span>  // Ganti "KULLA"
```

### Ubah Warna
**File**: `/tailwind.config.ts`
```ts
'kulla-dark-green': '#2D5016',  // Ganti hex color
'kulla-brown': '#8B6F47',
// ... dst
```

### Tambah Produk
**File**: `/lib/products.ts`
```ts
{
  id: 'produk-baru',
  name: 'Nama Produk Baru',
  category: 'Kategori',
  price: 50000,
  image: 'https://image-url.jpg',
  description: 'Deskripsi',
  details: 'Detail lengkap'
}
```

### Ubah Nomor WhatsApp
**File**: `/lib/whatsapp.ts`
```ts
export const WHATSAPP_NUMBER = '62812345678'  // Ganti nomor
```

---

## Common Commands

```bash
# Development
npm run dev           # Jalankan dev server

# Build & Deploy
npm run build         # Build production
npm start             # Run production build

# Troubleshooting
npm run lint          # Check code errors
npm run type-check    # Check TypeScript
```

---

## Deploy ke Vercel

### Method 1: Vercel CLI
```bash
npm i -g vercel       # Install Vercel CLI
vercel                # Deploy & follow prompts
```

### Method 2: GitHub + Vercel Dashboard
1. Push ke GitHub
2. Go to vercel.com
3. Import repository
4. Deploy!

---

## Troubleshooting

| Issue | Solusi |
|-------|--------|
| Port 3000 sudah terpakai | `npm run dev -- -p 3001` |
| Build error | `rm -rf .next && npm run build` |
| Cart tidak tersimpan | Clear browser cache |
| WhatsApp tidak buka | Cek format nomor di `/lib/whatsapp.ts` |
| Image tidak load | Gunakan URL image yang valid |

---

## Production Checklist

- [ ] Update WhatsApp number
- [ ] Update semua product images (pakai image asli)
- [ ] Edit footer contact info
- [ ] Setup domain custom (bukan localhost)
- [ ] Test semua features di production
- [ ] Setup analytics (optional)
- [ ] Optimize images
- [ ] Add SEO metadata

---

## Next Steps

1. **Customize warna** - Edit `/tailwind.config.ts`
2. **Update produk** - Edit `/lib/products.ts`
3. **Setup WhatsApp** - Edit `/lib/whatsapp.ts`
4. **Deploy** - Push ke GitHub → Deploy ke Vercel
5. **Monitor** - Track orders via WhatsApp

---

## Docs Lengkap

Untuk detail lebih lengkap, baca `README.md`

---

**Butuh bantuan?** Baca `WHATSAPP_SETUP.md` untuk WhatsApp integration

**Good luck! 🚀**
