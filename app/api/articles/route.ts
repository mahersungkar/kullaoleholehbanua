export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabase-admin';
import { checkAuth } from '@/lib/api-auth';
import { z } from 'zod';

const articleSchema = z.object({
  title: z.string().min(1),
  excerpt: z.string().min(1), // NOT NULL
  content: z.string().min(1), // NOT NULL
  image_url: z.string().min(1), // NOT NULL
  published_date: z.string().optional().nullable(),
  author: z.string().optional().nullable(),
});

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .order('published_date', { ascending: false });

    if (error) throw error;
    
    const articles = data.map(a => ({
      ...a,
      image: a.image_url,
      date: a.published_date
    }));

    return NextResponse.json(articles);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const user = await checkAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id } = body;
    
    // Normalize and Clean Data sesuai Skema SQL Bos
    const cleanData = {
      title: body.title,
      content: body.content || '',
      excerpt: body.excerpt || body.content?.substring(0, 150) || '-',
      image_url: body.image || body.image_url || '',
      published_date: body.date || body.published_date || new Date().toISOString().split('T')[0],
      author: body.author || ''
    };

    const validation = articleSchema.safeParse(cleanData);
    if (!validation.success) {
      return NextResponse.json({ error: 'Validation failed', details: validation.error.format() }, { status: 400 });
    }

    const payload = validation.data;
    let result;

    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id || '');

    if (id && isUUID) {
      result = await supabase.from('articles').update(payload).eq('id', id);
    } else {
      result = await supabase.from('articles').insert([payload]);
    }

    if (result.error) {
      console.error('Supabase Error:', result.error);
      return NextResponse.json({ error: result.error.message }, { status: 500 });
    }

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
    const { error } = await supabase.from('articles').delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
