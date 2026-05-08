-- ==========================================
-- KULLA OLEH-OLEH BANUA - COMPLETE SUPABASE SCHEMA
-- ==========================================

-- 1. Create Admins / Profiles Table (For Profile Page & Security)
CREATE TABLE public.admin_profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT DEFAULT 'admin',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT admin_profiles_pkey PRIMARY KEY (id)
);

-- 2. Create Categories Table
CREATE TABLE public.categories (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT categories_pkey PRIMARY KEY (id)
);

-- 3. Create Products Table
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  category_id UUID,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  details TEXT,
  price NUMERIC NOT NULL DEFAULT 0,
  promo_price NUMERIC,
  is_promo BOOLEAN DEFAULT false,
  image_url TEXT NOT NULL,
  images TEXT[], -- Array of additional image URLs (gallery)
  badge TEXT,
  is_featured BOOLEAN DEFAULT false,
  seo_title TEXT,
  seo_description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT products_pkey PRIMARY KEY (id),
  CONSTRAINT products_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.categories(id) ON DELETE SET NULL
);

-- 4. Create Banners Table
CREATE TABLE public.banners (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  title1 TEXT NOT NULL,
  title2 TEXT,
  description TEXT,
  image_url TEXT NOT NULL,
  link_url TEXT,
  button_text TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT banners_pkey PRIMARY KEY (id)
);

-- 5. Create Articles Table
CREATE TABLE public.articles (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT NOT NULL,
  author TEXT NOT NULL DEFAULT 'Kulla Admin',
  published_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT articles_pkey PRIMARY KEY (id)
);

-- 6. Create Site Content Table (For Dynamic Sections like Curated, Pesona, Contact)
CREATE TABLE public.site_content (
  key TEXT NOT NULL,
  content JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT site_content_pkey PRIMARY KEY (key)
);

-- 7. Create Orders Table
CREATE TABLE public.orders (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  total_amount NUMERIC NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, processing, completed, cancelled
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT orders_pkey PRIMARY KEY (id)
);

-- 8. Create Order Items Table (Normalized)
CREATE TABLE public.order_items (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL,
  product_id UUID, -- Can be null if product is deleted
  product_name TEXT NOT NULL, -- Stored historically in case product name changes
  quantity INTEGER NOT NULL DEFAULT 1,
  price NUMERIC NOT NULL, -- Price at the time of purchase
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT order_items_pkey PRIMARY KEY (id),
  CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE CASCADE,
  CONSTRAINT order_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE SET NULL
);

-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Public Read Access for Frontend
CREATE POLICY "Allow public read-only access for categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access for products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access for banners" ON public.banners FOR SELECT USING (is_active = true);
CREATE POLICY "Allow public read-only access for articles" ON public.articles FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access for site_content" ON public.site_content FOR SELECT USING (true);

-- Allow public to create orders (Checkout flow)
CREATE POLICY "Allow public to insert orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public to insert order_items" ON public.order_items FOR INSERT WITH CHECK (true);

-- Authenticated Admin Access (Full Access to all tables)
-- Assuming authenticated users are admins
CREATE POLICY "Allow authenticated full access for admin_profiles" ON public.admin_profiles FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access for categories" ON public.categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access for products" ON public.products FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access for banners" ON public.banners FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access for articles" ON public.articles FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access for site_content" ON public.site_content FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access for orders" ON public.orders FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access for order_items" ON public.order_items FOR ALL USING (auth.role() = 'authenticated');
