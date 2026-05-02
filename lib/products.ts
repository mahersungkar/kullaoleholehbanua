export interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  details: string
}

export const PRODUCTS: Product[] = [
  // Diamonds & Jewelry
  {
    id: 'berlian-1',
    name: 'Berlian Batu Permata Asli',
    category: 'Berlian & Aksesoris',
    price: 1500000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop',
    description: 'Berlian murni berkualitas tinggi dari penambangan Kalimantan',
    details: 'Batu permata asli dengan sertifikat keaslian, kemasan eksklusif'
  },
  {
    id: 'kalung-1',
    name: 'Kalung Emas Berlian',
    category: 'Berlian & Aksesoris',
    price: 850000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop',
    description: 'Kalung berlian dengan emas asli 24k',
    details: 'Desain elegan, cocok untuk acara spesial'
  },
  {
    id: 'cincin-1',
    name: 'Cincin Berlian Premium',
    category: 'Berlian & Aksesoris',
    price: 920000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop',
    description: 'Cincin berlian dengan desain klasik dan modern',
    details: 'Tersedia berbagai ukuran, kemasan gift box'
  },

  // Snacks & Food
  {
    id: 'amplang-1',
    name: 'Kerupuk Amplang Original',
    category: 'Oleh-Oleh Makanan',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1599599810694-e4d7f1e14d94?w=500&h=500&fit=crop',
    description: 'Kerupuk amplang khas Banjarmasin, renyah dan gurih',
    details: 'Kemasan 250g, bahan pilihan, tanpa pengawet berbahaya'
  },
  {
    id: 'amplang-2',
    name: 'Amplang Rasa Udang Premium',
    category: 'Oleh-Oleh Makanan',
    price: 55000,
    image: 'https://images.unsplash.com/photo-1599599810694-e4d7f1e14d94?w=500&h=500&fit=crop',
    description: 'Amplang premium dengan rasa udang yang kuat',
    details: 'Kemasan 300g, produk terbaru dengan citarasa lebih kaya'
  },
  {
    id: 'kerupuk-1',
    name: 'Kerupuk Mentah Kalimantan',
    category: 'Oleh-Oleh Makanan',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1599599810694-e4d7f1e14d94?w=500&h=500&fit=crop',
    description: 'Kerupuk mentah siap goreng dari Kalimantan',
    details: 'Kemasan 500g, bisa disimpan lama, hasil goreng renyah maksimal'
  },

  // Coffee
  {
    id: 'kopi-1',
    name: 'Kopi Robusta Kalimantan Murni',
    category: 'Kopi Premium',
    price: 75000,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=500&h=500&fit=crop',
    description: 'Kopi robusta pilihan dari perkebunan terbaik Kalimantan',
    details: 'Kemasan 250g, biji kopi utuh, aroma khas dan cita rasa nikmat'
  },
  {
    id: 'kopi-2',
    name: 'Kopi Arabika Specialty Grade',
    category: 'Kopi Premium',
    price: 125000,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=500&h=500&fit=crop',
    description: 'Kopi arabika specialty grade dari Kalimantan Tengah',
    details: 'Kemasan 200g, roasted medium, cocok untuk filter coffee'
  },
  {
    id: 'kopi-3',
    name: 'Kopi Giling Instan Kalimantan',
    category: 'Kopi Premium',
    price: 50000,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=500&h=500&fit=crop',
    description: 'Kopi giling instan yang praktis dan nikmat',
    details: 'Kemasan 10 sachet x 20g, cocok dibawa travel'
  },

  // Souvenirs & Handicrafts
  {
    id: 'boneka-1',
    name: 'Boneka Wayang Kalimantan',
    category: 'Souvenir',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1595518684231-a1e6e5b0ae49?w=500&h=500&fit=crop',
    description: 'Boneka wayang tradisional Kalimantan dengan desain unik',
    details: 'Tinggi 30cm, bahan berkualitas, detail kriya tangan'
  },
  {
    id: 'boneka-2',
    name: 'Boneka Dayak Asli',
    category: 'Souvenir',
    price: 95000,
    image: 'https://images.unsplash.com/photo-1595518684231-a1e6e5b0ae49?w=500&h=500&fit=crop',
    description: 'Boneka tradisional Suku Dayak dengan pakaian autentik',
    details: 'Koleksi eksklusif, setiap boneka unik'
  },
  {
    id: 'tas-1',
    name: 'Tas Tangan Batik Kalimantan',
    category: 'Souvenir',
    price: 145000,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop',
    description: 'Tas tangan dengan motif batik khas Kalimantan',
    details: 'Bahan premium, jahitan berkualitas, cocok untuk hadiah'
  },
  {
    id: 'tas-2',
    name: 'Tas Dompet Kulit Asli',
    category: 'Souvenir',
    price: 165000,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop',
    description: 'Dompet dan tas dari kulit asli Kalimantan',
    details: 'Warna alami, tahan lama, design minimalis modern'
  },

  // Additional Souvenirs
  {
    id: 'batik-1',
    name: 'Kemeja Batik Kalimantan',
    category: 'Souvenir',
    price: 125000,
    image: 'https://images.unsplash.com/photo-1564622506233-ba79411cfb13?w=500&h=500&fit=crop',
    description: 'Kemeja batik dengan motif tradisional Kalimantan',
    details: 'Bahan katun premium, tersedia size S-XXL'
  },
  {
    id: 'patung-1',
    name: 'Patung Kayu Dayak',
    category: 'Souvenir',
    price: 225000,
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=500&fit=crop',
    description: 'Patung kayu dengan ukiran tangan khas Dayak',
    details: 'Tinggi 40cm, kayu jati pilihan, detail sempurna'
  },
  {
    id: 'pangolin-1',
    name: 'Pangolin Souvenir Set',
    category: 'Souvenir',
    price: 135000,
    image: 'https://images.unsplash.com/photo-1589985191326-e50acde4abbb?w=500&h=500&fit=crop',
    description: 'Set souvenir dengan tema konservasi Pangolin Kalimantan',
    details: 'Membantu program konservasi, isi lengkap 5 barang'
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
