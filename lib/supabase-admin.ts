if (typeof window !== 'undefined') {
  throw new Error('This module can only be used on the server side.')
}

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
// Menggunakan Service Role Key jika ada (untuk bypass RLS di Backend), jika tidak fallback ke Anon
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('[supabase-admin] SUPABASE_SERVICE_ROLE_KEY belum di-set — memakai anon key, operasi admin bisa gagal karena RLS.')
}

// Initialize Supabase Admin client (Hanya boleh dipanggil di Server/API Routes)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})
