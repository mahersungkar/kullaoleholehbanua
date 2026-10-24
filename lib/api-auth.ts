import { supabaseAdmin as supabase } from '@/lib/supabase-admin';
import { isSuperAdminEmail } from '@/lib/admin-config';
import { createServerClient } from '@supabase/ssr';
import { cookies, headers } from 'next/headers';
import { timingSafeEqual } from 'crypto';

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

export async function checkAuth() {
  try {
    const headersList = await headers();
    const authHeader = headersList.get('authorization');
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;

    // 1. Secret khusus untuk skrip CLI/Automation (bukan Service Role Key).
    //    Nonaktif jika INTERNAL_API_SECRET tidak di-set.
    const internalSecret = process.env.INTERNAL_API_SECRET;
    if (token && internalSecret && safeEqual(token, internalSecret)) {
      return { id: 'automation-admin', role: 'internal' };
    }

    // 2. Browser Session Check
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

    let { data: { user } } = await supabaseBrowser.auth.getUser();

    // Fallback ke token manual jika cookie tidak ada
    if (!user && token) {
      const { data } = await supabase.auth.getUser(token);
      user = data.user;
    }

    if (!user) return null;

    // User yang login tetap HARUS admin, apa pun jalur loginnya
    if (isSuperAdminEmail(user.email)) return user;

    const { data: profile } = await supabase
      .from('admin_profiles')
      .select('id')
      .eq('user_id', user.id)
      .maybeSingle();

    return profile ? user : null;
  } catch (error) {
    return null;
  }
}
