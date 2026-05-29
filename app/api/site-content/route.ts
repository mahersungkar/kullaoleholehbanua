export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabase-admin';
import { checkAuth } from '@/lib/api-auth';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('site_content')
      .select('*');

    if (error) throw error;

    // Transform array of {key, content} to a single object { [key]: content }
    const siteContent = data.reduce((acc: any, item: any) => {
      acc[item.key] = item.content;
      return acc;
    }, {});

    return NextResponse.json(siteContent);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { key, content, batch } = body;

    if (batch && Array.isArray(batch)) {
      // BATCH UPDATE
      const { error } = await supabase
        .from('site_content')
        .upsert(batch.map((item: any) => ({
          key: item.key,
          content: item.content,
          updated_at: new Date().toISOString()
        })));
      
      if (error) {
        console.error('Supabase Batch Upsert Error:', error);
        throw error;
      }
      return NextResponse.json({ success: true });
    }

    if (!key || !content) {
      return NextResponse.json({ error: 'Key and content are required' }, { status: 400 });
    }

    const { error } = await supabase
      .from('site_content')
      .upsert({ key, content, updated_at: new Date().toISOString() });

    if (error) {
      console.error('Supabase Upsert Error:', error);
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Site Content Update Error:', error);
    return NextResponse.json({ 
      error: error.message || 'Unknown server error',
      stack: error.stack,
      details: error
    }, { status: 500 });
  }
}
