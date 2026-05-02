export interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  details: string
  badge?: string
}

export const PRODUCTS: Product[] = [
  {
    id: 'berlian-1',
    name: 'Berlian Batu Permata Asli',
    category: 'Berlian & Aksesoris',
    price: 1500000,
    image: '/product_ring.png',
    description: 'Berlian murni berkualitas tinggi dari penambangan Kalimantan',
    details: 'Batu permata asli dengan sertifikat keaslian, kemasan eksklusif',
    badge: 'Premium',
  },
  {
    id: 'kalung-1',
    name: 'Kalung Emas Berlian',
    category: 'Berlian & Aksesoris',
    price: 850000,
    image: '/product_ring.png',
    description: 'Kalung berlian dengan emas asli 24k',
    details: 'Desain elegan, cocok untuk acara spesial',
  },
  {
    id: 'cincin-1',
    name: 'Cincin Berlian Premium',
    category: 'Berlian & Aksesoris',
    price: 920000,
    image: '/product_ring.png',
    description: 'Cincin berlian dengan desain klasik dan modern',
    details: 'Tersedia berbagai ukuran, kemasan gift box',
  },
  {
    id: 'amplang-1',
    name: 'Kerupuk Amplang Original',
    category: 'Oleh-Oleh Makanan',
    price: 45000,
    image: '/product_amplang.png',
    description: 'Kerupuk amplang khas Banjarmasin, renyah dan gurih',
    details: 'Kemasan 250g, bahan pilihan, tanpa pengawet berbahaya',
    badge: 'Terlaris',
  },
  {
    id: 'amplang-2',
    name: 'Amplang Rasa Udang Premium',
    category: 'Oleh-Oleh Makanan',
    price: 55000,
    image: '/product_amplang.png',
    description: 'Amplang premium dengan rasa udang yang kuat',
    details: 'Kemasan 300g, produk terbaru dengan citarasa lebih kaya',
  },
  {
    id: 'kerupuk-1',
    name: 'Kerupuk Mentah Kalimantan',
    category: 'Oleh-Oleh Makanan',
    price: 35000,
    image: '/product_amplang.png',
    description: 'Kerupuk mentah siap goreng dari Kalimantan',
    details: 'Kemasan 500g, bisa disimpan lama, hasil goreng renyah maksimal',
  },
  {
    id: 'kopi-1',
    name: 'Kopi Robusta Kalimantan Murni',
    category: 'Kopi Premium',
    price: 75000,
    image: '/product_bag.png',
    description: 'Kopi robusta pilihan dari perkebunan terbaik Kalimantan',
    details: 'Kemasan 250g, biji kopi utuh, aroma khas dan cita rasa nikmat',
  },
  {
    id: 'kopi-2',
    name: 'Kopi Arabika Specialty Grade',
    category: 'Kopi Premium',
    price: 125000,
    image: '/product_bag.png',
    description: 'Kopi arabika specialty grade dari Kalimantan Tengah',
    details: 'Kemasan 200g, roasted medium, cocok untuk filter coffee',
  },
  {
    id: 'kopi-3',
    name: 'Kopi Giling Instan Kalimantan',
    category: 'Kopi Premium',
    price: 50000,
    image: '/product_bag.png',
    description: 'Kopi giling instan yang praktis dan nikmat',
    details: 'Kemasan 10 sachet x 20g, cocok dibawa travel',
  },
  {
    id: 'boneka-1',
    name: 'Boneka Wayang Kalimantan',
    category: 'Souvenir',
    price: 85000,
    image: '/product_doll.png',
    description: 'Boneka wayang tradisional Kalimantan dengan desain unik',
    details: 'Tinggi 30cm, bahan berkualitas, detail kriya tangan',
  },
  {
    id: 'boneka-2',
    name: 'Boneka Dayak Asli',
    category: 'Souvenir',
    price: 95000,
    image: '/product_doll.png',
    description: 'Boneka tradisional Suku Dayak dengan pakaian autentik',
    details: 'Koleksi eksklusif, setiap boneka unik',
  },
  {
    id: 'tas-1',
    name: 'Tas Tangan Rotan Kalimantan',
    category: 'Souvenir',
    price: 145000,
    image: '/product_bag.png',
    description: 'Tas tangan rotan anyaman khas Kalimantan',
    details: 'Bahan premium, jahitan berkualitas, cocok untuk hadiah',
  },
  {
    id: 'tas-2',
    name: 'Tas Dompet Kulit Asli',
    category: 'Souvenir',
    price: 165000,
    image: '/product_bag.png',
    description: 'Dompet dan tas dari kulit asli Kalimantan',
    details: 'Warna alami, tahan lama, design minimalis modern',
  },
  {
    id: 'batik-1',
    name: 'Kemeja Batik Kalimantan',
    category: 'Souvenir',
    price: 125000,
    image: '/product_doll.png',
    description: 'Kemeja batik dengan motif tradisional Kalimantan',
    details: 'Bahan katun premium, tersedia size S-XXL',
  },
  {
    id: 'patung-1',
    name: 'Patung Kayu Dayak',
    category: 'Souvenir',
    price: 225000,
    image: '/product_doll.png',
    description: 'Patung kayu dengan ukiran tangan khas Dayak',
    details: 'Tinggi 40cm, kayu jati pilihan, detail sempurna',
    badge: 'Premium',
  },
]

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter(p => p.category === category)
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id)
}

export function getAllCategories(): string[] {
  return Array.from(new Set(PRODUCTS.map(p => p.category)))
}
