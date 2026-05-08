-- ==========================================
-- KULLA OLEH-OLEH BANUA - FINAL SUPABASE SCHEMA
-- Verified against frontend codebase on 2026-05-08
-- Run this entire file in Supabase SQL Editor
-- ==========================================

-- 1. Create Admin Profiles
-- Linked to Supabase Auth for password management via auth.users
CREATE TABLE public.admin_profiles (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  role text DEFAULT 'admin'::text,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT admin_profiles_pkey PRIMARY KEY (id)
);

-- 2. Create Categories
CREATE TABLE public.categories (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT categories_pkey PRIMARY KEY (id)
);

-- 3. Create Products
-- FIX: images uses TEXT[] (not bare ARRAY — invalid PostgreSQL syntax)
-- FIX: Added CHECK constraints for price validation
CREATE TABLE public.products (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  name text NOT NULL,
  description text NOT NULL,
  details text,
  price numeric NOT NULL DEFAULT 0,
  promo_price numeric,
  is_promo boolean DEFAULT false,
  image_url text NOT NULL,
  images text[],
  badge text,
  is_featured boolean DEFAULT false,
  seo_title text,
  seo_description text,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT products_pkey PRIMARY KEY (id),
  CONSTRAINT products_price_check CHECK (price >= 0),
  CONSTRAINT products_promo_price_check CHECK (promo_price IS NULL OR promo_price >= 0)
);

-- 4. Create Banners
-- FIX: title1 is now nullable to support image-only banners (admin toggle)
-- FIX: Added show_text and show_buttons columns used by admin CMS
CREATE TABLE public.banners (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  title1 text,
  title2 text,
  description text,
  image_url text NOT NULL,
  link_url text,
  button_text text,
  order_index integer DEFAULT 0,
  is_active boolean DEFAULT true,
  show_text boolean DEFAULT true,
  show_buttons boolean DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT banners_pkey PRIMARY KEY (id)
);

-- 5. Create Articles
-- FIX: column name is 'image_url' not 'image', and 'published_date' not 'date'
-- NOTE: lib/articles.ts currently expects 'image' and 'date' — mapper needed on migration
CREATE TABLE public.articles (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  title text NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  image_url text NOT NULL,
  author text NOT NULL DEFAULT 'Kulla Admin'::text,
  published_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT articles_pkey PRIMARY KEY (id)
);

-- 6. Create Site Content
-- Stores all dynamic text: whatsapp-number, office-locations, pesona_section, curated_section
CREATE TABLE public.site_content (
  key text NOT NULL,
  content jsonb NOT NULL,
  updated_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT site_content_pkey PRIMARY KEY (key)
);

-- 7. Create Orders
-- FIX: Added CHECK constraint so status can only be valid values
CREATE TABLE public.orders (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_address text NOT NULL,
  total_amount numeric NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending'::text,
  notes text,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT orders_pkey PRIMARY KEY (id),
  CONSTRAINT orders_status_check CHECK (status IN ('pending', 'processing', 'completed', 'cancelled'))
);

-- 8. Create Order Items (MUST be after orders and products)
-- FIX: This table must be created AFTER orders and products due to FK dependencies
-- product_name stored historically so it survives product renames/deletes
CREATE TABLE public.order_items (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL,
  product_id uuid,
  product_name text NOT NULL,
  quantity integer NOT NULL DEFAULT 1,
  price numeric NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT order_items_pkey PRIMARY KEY (id),
  CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE CASCADE,
  CONSTRAINT order_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE SET NULL,
  CONSTRAINT order_items_quantity_check CHECK (quantity > 0),
  CONSTRAINT order_items_price_check CHECK (price >= 0)
);

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================

ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Public Read (Frontend Catalog & Blog)
CREATE POLICY "Public can read categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Public can read products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public can read active banners" ON public.banners FOR SELECT USING (is_active = true);
CREATE POLICY "Public can read articles" ON public.articles FOR SELECT USING (true);
CREATE POLICY "Public can read site_content" ON public.site_content FOR SELECT USING (true);

-- Public Write (Checkout Flow)
CREATE POLICY "Public can create orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can create order_items" ON public.order_items FOR INSERT WITH CHECK (true);

-- Authenticated Admin (Full CRUD)
CREATE POLICY "Admins manage admin_profiles" ON public.admin_profiles FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins manage categories" ON public.categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins manage products" ON public.products FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins manage banners" ON public.banners FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins manage articles" ON public.articles FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins manage site_content" ON public.site_content FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins manage orders" ON public.orders FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins manage order_items" ON public.order_items FOR ALL USING (auth.role() = 'authenticated');
