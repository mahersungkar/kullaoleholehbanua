export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabase-admin';
import { checkAuth } from '@/lib/api-auth';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('position', { ascending: true })
      .order('name', { ascending: true });

    if (error) throw error;
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const category = await request.json();
    const { id, ...rest } = category;

    // Check if we are trying to update a fixed category's name/slug
    if (id) {
      const { data: existing } = await supabase
        .from('categories')
        .select('is_fixed')
        .eq('id', id)
        .single();
      
      if (existing?.is_fixed) {
        // Only allow updating non-critical fields if any, but name/slug should be protected
        // For simplicity, block update if fixed
        return NextResponse.json({ error: 'Kategori wajib tidak dapat diubah' }, { status: 403 });
      }
    }

    let result;
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    if (id && isUUID) {
      result = await supabase.from('categories').update(rest).eq('id', id);
    } else {
      result = await supabase.from('categories').insert([rest]);
    }

    if (result.error) throw result.error;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });

    // Check if fixed
    const { data: existing } = await supabase
      .from('categories')
      .select('is_fixed')
      .eq('id', id)
      .single();
    
    if (existing?.is_fixed) {
      return NextResponse.json({ error: 'Kategori wajib tidak dapat dihapus' }, { status: 403 });
    }

    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

