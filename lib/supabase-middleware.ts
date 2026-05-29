import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  // PROTEKSI ADMIN
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (!user) {
      return NextResponse.redirect(new URL('/login', request.url))
    }

    // VERIFIKASI ADMIN: Cek di DB apakah user ini admin
    const superAdmins = ['admin@kulla.com', 'kullaoleholehbanua@gmail.com', 'simleyy08@gmail.com'];
    const isSuperAdmin = superAdmins.includes(user.email?.toLowerCase() || '');

    if (!isSuperAdmin) {
      // Gunakan Service Role Key untuk bypass RLS saat pengecekan profile
      // Kita buat client baru tanpa fungsi 'set' cookie agar aman di middleware
      const adminClient = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!,
        {
          cookies: {
            get(name: string) { return request.cookies.get(name)?.value },
            set() {},
            remove() {}
          }
        }
      )

      const { data: profile } = await adminClient
        .from('admin_profiles')
        .select('id')
        .eq('user_id', user.id)
        .single()

      if (!profile) {
        console.warn(`Unauthorized access attempt by: ${user.email}`);
        // Jika bukan admin, logout paksa dan buang ke login
        const { data: { session } } = await supabase.auth.getSession()
        if (session) await supabase.auth.signOut()
        return NextResponse.redirect(new URL('/login?error=unauthorized', request.url))
      }
    }
  }

  return response
}
