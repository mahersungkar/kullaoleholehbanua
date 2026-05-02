# Setup WhatsApp untuk KULLA Marketplace

## Langkah-Langkah Setup

### 1. Dapatkan WhatsApp Number Anda
- Gunakan nomor WhatsApp pribadi atau WhatsApp Business
- Format: Kode negara + nomor (tanpa tanda +)
- Contoh untuk Indonesia:
  - `6281234567890` (direkomendasikan)
  - `62-8123-4567-890` (akan dikonversi otomatis)

### 2. Update WhatsApp Number di Kode

Buka file: `/lib/whatsapp.ts`

Cari baris ini:
```typescript
export const WHATSAPP_NUMBER = '6281234567890' // Replace with your WhatsApp number
```

Ganti dengan nomor Anda:
```typescript
export const WHATSAPP_NUMBER = '62YOUR_ACTUAL_NUMBER_WITHOUT_PLUS'
```

Contoh:
```typescript
export const WHATSAPP_NUMBER = '62812987654321'
```

### 3. Test WhatsApp Integration

1. **Lokal Testing (Development)**
   - Jalankan: `npm run dev`
   - Buka: `http://localhost:3000`
   - Tambahkan produk ke keranjang
   - Isi data pelanggan
   - Klik "Checkout via WhatsApp"
   - Pastikan pesan terkirim dengan benar

2. **Mobile Testing**
   - Jika di mobile phone dengan WhatsApp terinstall:
     - Link akan membuka WhatsApp app langsung
     - Pesan sudah ter-format lengkap
   - Jika di desktop tanpa WhatsApp:
     - Link akan membuka WhatsApp Web

### 4. Format Nomor yang Benar

**Untuk Indonesia:**
```
Nomor asli: +62 812-3456-789
WhatsApp Code: 62812345678 ✅
SALAH: +62812345678 ❌
SALAH: 08123456789 ❌
```

**Untuk Negara Lain:**
- Ganti `62` dengan kode negara
- Hapus leading `0` jika ada

| Negara | Kode | Contoh |
|--------|------|--------|
| Indonesia | 62 | 62812345678 |
| Malaysia | 60 | 60123456789 |
| Singapura | 65 | 6581234567 |
| Thailand | 66 | 6681234567 |
| Filipina | 63 | 6381234567 |

### 5. Best Practices

✅ **DO:**
- Gunakan nomor yang aktif dan sering online
- Gunakan WhatsApp Business untuk response lebih cepat
- Set WhatsApp status dan avatar yang profesional
- Siapkan template balasan untuk respons cepat

❌ **DONT:**
- Jangan ubah nomor di `WHATSAPP_NUMBER` setelah ada customer
- Jangan lupa update saat migrasi nomor
- Jangan share nomor di public code

### 6. Customize Pesan WhatsApp

Jika ingin mengubah format pesan, edit file `/lib/whatsapp.ts`

Fungsi `generateOrderMessage()` menghasilkan pesan. Format default:
```
*PESANAN KULLA - OLEH-OLEH KALIMANTAN*

*DATA PELANGGAN:*
Nama: ...
Nomor WhatsApp: ...
Alamat: ...

*RINCIAN PESANAN:*
• Produk 1 x Qty = Harga
• Produk 2 x Qty = Harga

Subtotal: ...
PPN 10%: ...
*TOTAL: ...*
```

Untuk mengubah, modifikasi template di fungsi tersebut.

### 7. Monitoring & Support

**Tracking Pesanan:**
- Pastikan WhatsApp tersimpan pesanan customer
- Reply cepat untuk konfirmasi
- Update status pengiriman secara berkala

**Common Issues:**

1. **"Tombol WhatsApp tidak buka"**
   - Verifikasi format nomor (tanpa +)
   - Coba di device/browser berbeda
   - Check if WhatsApp/WhatsApp Web is available

2. **"Pesan format tidak benar"**
   - Check encoding di generateOrderMessage()
   - Pastikan input nama/alamat tidak ada character spesial

3. **"Nomor invalid"**
   - Hapus tanda plus (+)
   - Hapus tanda hubung (-)
   - Gunakan format: `6281234567890`

### 8. Deployment ke Production

Setelah test di lokal:

1. Commit & push code ke GitHub
2. Deploy ke Vercel/hosting pilihan
3. Verify WhatsApp number masih benar di production
4. Test checkout di production
5. Monitor WhatsApp messages

### 9. Integrasi API (Optional Future)

Jika ingin integrasi WhatsApp Business API nanti:

```typescript
// Pseudo code untuk future implementation
const response = await fetch('https://graph.instagram.com/v18.0/YOUR_PHONE_ID/messages', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${WHATSAPP_BUSINESS_TOKEN}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    messaging_product: 'whatsapp',
    to: customerPhone,
    type: 'text',
    text: { body: message }
  })
})
```

## Support

Jika ada masalah:
1. Cek format nomor di `/lib/whatsapp.ts`
2. Test di browser berbeda
3. Cek WhatsApp app status (online/offline)
4. Cek internet connection

---

**Selamat! Setup WhatsApp sudah siap. Mulai terima pesanan dari customer!**
