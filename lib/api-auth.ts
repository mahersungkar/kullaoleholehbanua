import { supabaseAdmin as supabase } from '@/lib/supabase-admin';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function checkAuth() {
  try {
    const { headers } = await import('next/headers');
    const headersList = await headers();
    const authHeader = headersList.get('authorization');
    const token = authHeader?.split(' ')[1];

    // 1. PRIORITAS: Service Role Key (CLI/Automation)
    if (token && token === process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return { id: 'automation-admin', role: 'service_role' };
    }

    // 2. Browser Session Check (Optimized)
    const cookieStore = await cookies();
    const supabaseBrowser = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() { return cookieStore.getAll() },
          setAll() {}, // No need to set cookies in Auth Check
        },
      }
    );

    const { data: { user: sessionUser } } = await supabaseBrowser.auth.getUser();
    
    if (!sessionUser && token) {
        // Fallback ke token manual jika cookie tidak ada
        const { data: { user: tokenUser } } = await supabase.auth.getUser(token);
        if (tokenUser) return tokenUser;
    }

    if (sessionUser) {
      // JALUR KILAT: Super Admin Email (No DB lookup needed)
      const vvipEmails = ['simleyy08@gmail.com', 'admin@kulla.com', 'kullaoleholehbanua@gmail.com'];
      if (vvipEmails.includes(sessionUser.email?.toLowerCase() || '')) {
        return sessionUser;
      }

      // Jalur Biasa: Cek Profil
      const { data: profile } = await supabase
        .from('admin_profiles')
        .select('id')
        .eq('user_id', sessionUser.id)
        .maybeSingle();
      
      if (profile) return sessionUser;
    }

    return null;
  } catch (error) {
    return null;
  }
}
