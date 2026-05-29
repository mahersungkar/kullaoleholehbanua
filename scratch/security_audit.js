const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function testSecurity() {
  console.log('--- SECURITY AUDIT: TESTING RLS ---');
  
  // 1. Coba baca produk (Biasanya publik, ini oke kalau terbuka)
  const { data: products, error: readError } = await supabase.from('products').select('*').limit(1);
  console.log('Read Products (Public):', readError ? 'LOCKED 🔒' : 'OPEN ✅');

  // 2. Coba baca tabel admin_profiles (Harus LOCKED)
  const { data: profiles, error: profileError } = await supabase.from('admin_profiles').select('*').limit(1);
  console.log('Read Admin Profiles:', profileError ? 'LOCKED 🔒' : 'OPEN ✅ (WARNING!)');

  // 3. Coba insert produk tanpa auth (Harus LOCKED)
  const { error: insertError } = await supabase.from('products').insert([{ name: 'HACKED', price: 0, description: 'hacked' }]);
  console.log('Insert Product (No Auth):', insertError ? 'LOCKED 🔒' : 'OPEN ✅ (CRITICAL DANGER!)');
}

testSecurity();
