export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabase-admin';
import { z } from 'zod';

// Skema Validasi Sesuai SQL Bos
const bannerSchema = z.object({
  title1: z.string().optional().nullable(),
  title2: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  image_url: z.string().min(1, "Gambar wajib diunggah"),
  link_url: z.string().optional().nullable(),
  button_text: z.string().optional().nullable(),
  order_index: z.number().int().optional().default(0),
  is_active: z.boolean().optional().default(true),
  show_text: z.boolean().optional().default(true),
  show_buttons: z.boolean().optional().default(true),
});

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('banners')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) throw error;
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  // SEMENTARA BYPASS AUTH UNTUK DEBUGGING
  // const user = await checkAuth();
  // if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const { id } = body;
    
    const cleanData = {
      title1: body.title1 || null,
      title2: body.title2 || null,
      description: body.description || null,
      image_url: body.image_url || body.image || '',
      link_url: body.link_url || null,
      button_text: body.button_text || null,
      order_index: Number(body.order_index || 0),
      is_active: body.is_active !== undefined ? Boolean(body.is_active) : true,
      show_text: body.show_text !== undefined ? Boolean(body.show_text) : true,
      show_buttons: body.show_buttons !== undefined ? Boolean(body.show_buttons) : true,
    };

    const validation = bannerSchema.safeParse(cleanData);
    if (!validation.success) {
      return NextResponse.json({ 
        error: 'Data tidak valid secara skema', 
        details: validation.error.format() 
      }, { status: 400 });
    }

    const payload = validation.data;
    let result;
    
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id || '');

    if (id && isUUID) {
      result = await supabase.from('banners').update(payload).eq('id', id);
    } else {
      result = await supabase.from('banners').insert([payload]);
    }

    if (result.error) {
      console.error('SUPABASE DB ERROR:', result.error);
      return NextResponse.json({ error: `DB Error: ${result.error.message} (Code: ${result.error.code})` }, { status: 500 });
    }
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Banners API Crash:', error);
    return NextResponse.json({ error: `Server Crash: ${error.message}` }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID wajib ada' }, { status: 400 });

    const { error } = await supabase.from('banners').delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
