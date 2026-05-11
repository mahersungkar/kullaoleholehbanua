import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabase-admin';

export async function checkAuth() {
  try {
    // Get authorization header
    const headersList = await (await import('next/headers')).headers();
    const authHeader = headersList.get('authorization');
    const token = authHeader?.split(' ')[1];

    if (!token) {
      // In server components or API routes, we might not have the session 
      // if not using @supabase/ssr. For now, we fallback to checking if 
      // we can get the user from the admin client (which might work if 
      // there's a valid session in the environment, though unlikely in serverless)
      const { data: { user } } = await supabase.auth.getUser();
      return user || null;
    }

    // Verify token with Supabase
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) return null;
    
    return user;
  } catch (error) {
    return null;
  }
}
