-- ==========================================
-- KULLA OLEH-OLEH BANUA - SUPABASE SCHEMA
-- ==========================================

-- 1. Create Categories Table
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Products Table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  details TEXT,
  price NUMERIC NOT NULL DEFAULT 0,
  image_url TEXT NOT NULL,
  badge TEXT, -- Example: 'Premium', 'Terlaris'
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Banners Table
CREATE TABLE banners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title1 TEXT NOT NULL,
  title2 TEXT,
  description TEXT,
  image_url TEXT NOT NULL,
  link_url TEXT,
  button_text TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Create Site Content Table (For Dynamic Sections)
CREATE TABLE site_content (
  key TEXT PRIMARY KEY,
  content JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- SEED DATA (INITIAL DATA)
-- ==========================================

-- ==========================================
-- SEED DATA (INITIAL DATA)
-- ==========================================

-- Insert Initial Categories
INSERT INTO categories (name, slug) VALUES 
('Semua Produk', 'semua'),
('Berlian & Aksesoris', 'berlian'),
('Kerajinan', 'kerajinan'),
('Kuliner', 'kuliner'),
('Boneka', 'boneka');

-- Insert Initial Banners (Based on UI Design)
INSERT INTO banners (title1, title2, description, image_url, link_url, button_text, order_index, is_active) VALUES 
(
  'DISCOVER KALIMANTAN''S', 
  'FINEST GIFTS', 
  'Mahakarya budaya Banua — berlian, rotan, amplang, dan boneka tradisional.', 
  '/hero_image.png', 
  '#catalog', 
  'Jelajahi Katalog', 
  1, 
  true
),
(
  'KERAJINAN TANGAN', 
  'AUTENTIK DAYAK', 
  'Koleksi tas rotan dan anyaman premium langsung dari pengrajin lokal.', 
  '/product_bag.png', 
  '#catalog?cat=kerajinan', 
  'Lihat Koleksi', 
  2, 
  true
),
(
  'KULINER KHAS', 
  'KALIMANTAN', 
  'Nikmati kelezatan Amplang dan varian jajanan khas terbaik dari tanah Borneo.', 
  '/product_amplang.png', 
  '#catalog?cat=kuliner', 
  'Beli Sekarang', 
  3, 
  true
);

-- Insert Initial Site Content
INSERT INTO site_content (key, content) VALUES 
(
  'curated_section',
  '{
    "title1": "TEMUKAN KEUNIKAN KALIMANTAN,",
    "title2": "PILIH OLEH-OLEH IMPIANMU",
    "description": "Kalimantan cultural style dipadukan dengan estetika modern — temukan koleksi eksklusif yang menggabungkan keindahan tradisional dengan sentuhan masa kini.",
    "img_left": "/product_amplang.png",
    "img_right": "/product_bag.png",
    "img_center": "/product_doll.png",
    "badge_text": "Pilihan Utama"
  }'
),
(
  'pesona_section',
  '{
    "hashtag": "PESONA KALIMANTAN",
    "title_main": "Warisan Budaya dalam",
    "title_gold": "Setiap Produk",
    "description1": "Kalimantan souvenir merupakan perpaduan harmonis antara tradisi dan modernitas, menghadirkan keunikan budaya dan kekayaan alam Banua dalam setiap mahakarya.",
    "description2": "Setiap produk yang Anda beli langsung mendukung pengrajin lokal dan melestarikan tradisi budaya Kalimantan untuk generasi berikutnya.",
    "features": [
      "100% Produk Lokal Autentik",
      "Pemberdayaan Pengrajin Daerah",
      "Pelestarian Budaya Banua",
      "Kualitas Premium Terjamin"
    ],
    "images": [
      "/hero_image.png",
      "/product_bag.png",
      "/product_doll.png",
      "/product_ring.png"
    ]
  }'
);


-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================
-- Make tables readable by everyone (public), but only modifiable by authenticated admins.

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read-only access for categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access for products" ON products FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access for banners" ON banners FOR SELECT USING (is_active = true);
CREATE POLICY "Allow public read-only access for site_content" ON site_content FOR SELECT USING (true);


-- Note: For Insert/Update/Delete, you can set up specific Auth policies later
-- Example for allowing authenticated users to insert (if they are admin):
-- CREATE POLICY "Allow admin full access for categories" ON categories FOR ALL USING (auth.role() = 'authenticated');
