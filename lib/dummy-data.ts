
export const DUMMY_CATEGORIES = [
  { id: 'cat-1', name: 'Snack' },
  { id: 'cat-2', name: 'Fashion' },
  { id: 'cat-3', name: 'Jewellery' },
  { id: 'cat-4', name: 'Souvenir' }
];

export const DUMMY_PRODUCTS = [
  {
    id: 'prod-1',
    category_id: 'cat-1',
    name: 'Amplang Ikan Pipih Premium',
    category: 'Snack',
    price: 45000,
    promo_price: 35000,
    image: '/images/product_amplang.png',
    description: 'Amplang khas Kalimantan dengan rasa ikan pipih yang gurih dan renyah.',
    details: 'Amplang Ikan Pipih ini dibuat dari bahan-bahan pilihan tanpa pengawet. Cocok untuk cemilan keluarga.',
    badge: 'Best Seller',
    is_featured: true,
    is_promo: true
  },
  {
    id: 'prod-2',
    category_id: 'cat-1',
    name: 'Kerupuk Ikan Haruan',
    category: 'Snack',
    price: 25000,
    image: '/images/product_kerupuk.png',
    description: 'Kerupuk ikan haruan asli dengan tekstur yang sangat renyah.',
    details: 'Terbuat dari ikan haruan segar hasil tangkapan lokal.',
    is_featured: true
  },
  {
    id: 'prod-3',
    category_id: 'cat-2',
    name: 'Kain Sasirangan Motif Naga',
    category: 'Fashion',
    price: 150000,
    promo_price: 125000,
    image: '/images/product_sasirangan.png',
    description: 'Kain Sasirangan handmade dengan motif naga khas Banjar.',
    details: 'Bahan katun berkualitas tinggi, warna tidak luntur.',
    badge: 'Premium',
    is_featured: true,
    is_promo: true
  },
  {
    id: 'prod-4',
    category_id: 'cat-2',
    name: 'Kemeja Sasirangan Pria',
    category: 'Fashion',
    price: 250000,
    image: '/images/product_kemeja.png',
    description: 'Kemeja formal dengan sentuhan etnik sasirangan modern.',
    details: 'Tersedia ukuran S, M, L, XL, XXL.',
    is_featured: true
  },
  {
    id: 'prod-5',
    category_id: 'cat-3',
    name: 'Cincin Berlian Martapura Silver',
    category: 'Jewellery',
    price: 2500000,
    promo_price: 2100000,
    image: '/images/product_cincin.png',
    description: 'Cincin perak dengan hiasan berlian asli Martapura.',
    details: 'Dilengkapi sertifikat keaslian berlian.',
    badge: 'Limited',
    is_featured: true,
    is_promo: true
  },
  {
    id: 'prod-6',
    category_id: 'cat-3',
    name: 'Kalung Batu Permata Borneo',
    category: 'Jewellery',
    price: 750000,
    image: '/images/pesona_jewelry.png',
    description: 'Kalung dengan liontin batu permata alami dari pegunungan Borneo.',
    details: 'Tali kalung kuat dan tidak membuat alergi.',
    is_featured: true
  },
  {
    id: 'prod-7',
    category_id: 'cat-4',
    name: 'Miniatur Rumah Bubungan Tinggi',
    category: 'Souvenir',
    price: 350000,
    image: '/images/pesona_souvenir.png',
    description: 'Miniatur rumah adat Banjar dari kayu jati berkualitas.',
    details: 'Handmade oleh pengrajin lokal berpengalaman.',
    badge: 'Handmade',
    is_featured: true
  },
  {
    id: 'prod-8',
    category_id: 'cat-4',
    name: 'Gantungan Kunci Batu Kecubung',
    category: 'Souvenir',
    price: 15000,
    image: '/images/pesona_jewelry.png',
    description: 'Gantungan kunci cantik dengan batu kecubung asli.',
    details: 'Cocok untuk oleh-oleh dalam jumlah banyak.',
    is_featured: true
  }
];

export const DUMMY_BANNERS = [
  {
    id: 1,
    title1: 'Kelezatan Autentik Banua',
    title2: 'Oleh-Oleh Premium',
    description: 'Nikmati cita rasa khas Kalimantan Selatan dengan Amplang berkualitas ekspor dan aneka kudapan tradisional terbaik.',
    image: '/images/banner_snack.png',
    link: '/catalog',
    buttonText: 'Belanja Sekarang'
  },
  {
    id: 2,
    title1: 'Kemilau Martapura',
    title2: 'Koleksi Perhiasan Eksklusif',
    description: 'Pancarkan keanggunan Anda dengan koleksi berlian dan batu mulia asli dari Martapura, dikurasi khusus untuk Anda.',
    image: '/images/banner_jewelry.png',
    link: '/catalog?category=Jewellery',
    buttonText: 'Lihat Koleksi'
  },
  {
    id: 3,
    title1: 'Pesona Sasirangan',
    title2: 'Warisan Budaya Modern',
    description: 'Tampil elegan dengan mahakarya kain Sasirangan buatan tangan pengrajin lokal, memadukan tradisi dan gaya masa kini.',
    image: '/images/banner_fashion.png',
    link: '/catalog?category=Fashion',
    buttonText: 'Jelajahi Fashion'
  }
];

export const DUMMY_SITE_CONTENT = {
  'whatsapp-number': '62818123116',
  'office-locations': [
    {
      name: 'Kantor Pusat Kulla',
      address: 'Jl. Ahmad Yani KM 5.5, No. 12, Banjarmasin, Kalimantan Selatan',
      map_link: 'https://goo.gl/maps/example1'
    },
    {
      name: 'Cabang Banjarbaru',
      address: 'Jl. Panglima Batur No. 45, Banjarbaru, Kalimantan Selatan',
      map_link: 'https://goo.gl/maps/example2'
    }
  ],
  'pesona_section': {
    hashtag: "PESONA KALIMANTAN",
    title_main: "Warisan Budaya dalam",
    title_gold: "Setiap Produk",
    description1: "Kulla menghadirkan perpaduan harmonis antara tradisi dan modernitas, menghadirkan keunikan budaya dan kekayaan alam Banua dalam setiap mahakarya oleh-oleh khas Kalimantan.",
    description2: "Setiap produk yang Anda pilih langsung mendukung komunitas pengrajin lokal dan membantu melestarikan tradisi budaya Kalimantan untuk generasi masa depan.",
    features: [
      '100% Produk Lokal Autentik',
      'Pemberdayaan Pengrajin Daerah',
      'Pelestarian Budaya Banua',
      'Kualitas Premium Terjamin',
    ],
    images: [
      "/images/pesona_sasirangan.png",
      "/images/pesona_snacks.png",
      "/images/pesona_jewelry.png",
      "/images/pesona_souvenir.png"
    ]
  },
  'curated_section': {
    title1: "TEMUKAN KEUNIKAN KALIMANTAN,",
    title2: "PILIH OLEH-OLEH IMPIANMU",
    description: "Kalimantan cultural style dipadukan dengan estetika modern — temukan koleksi eksklusif yang menggabungkan keindahan tradisional dengan sentuhan masa kini yang mewah.",
    img_left: "/images/curated_left.png",
    img_right: "/images/curated_right.png",
    img_center: "/images/curated_center.png",
    badge_text: "Pilihan Utama"
  }
};

export const DUMMY_ARTICLES = [
  {
    id: "art-1",
    title: "Mengenal Sejarah Kain Sasirangan",
    excerpt: "Kain Sasirangan merupakan kain tradisional khas suku Banjar di Kalimantan Selatan yang memiliki nilai historis tinggi.",
    content: "Sasirangan adalah kain tradisional khas suku Banjar di Kalimantan Selatan...",
    image: "/images/product_sasirangan.png",
    author: "Kulla Admin",
    date: "2026-05-01"
  },
  {
    id: "art-2",
    title: "Cara Memilih Amplang Berkualitas",
    excerpt: "Amplang adalah cemilan favorit. Tapi tahukah Anda cara memilih amplang ikan pipih yang asli dan berkualitas?",
    content: "Memilih amplang berkualitas penting untuk mendapatkan rasa yang enak...",
    image: "/images/product_amplang.png",
    author: "Kulla Admin",
    date: "2026-05-03"
  },
  {
    id: "art-3",
    title: "Pesona Batu Kecubung Kalimantan",
    excerpt: "Kalimantan tidak hanya terkenal dengan intannya, tapi juga batu kecubung ungu yang menawan.",
    content: "Batu kecubung atau amethyst dari Kalimantan memiliki kualitas warna yang khas...",
    image: "/images/pesona_jewelry.png",
    author: "Kulla Admin",
    date: "2026-05-05"
  }
];
