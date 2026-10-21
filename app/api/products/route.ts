export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabase-admin';
import { checkAuth } from '@/lib/api-auth';
import { z } from 'zod';

// Sesuai Skema SQL Bos
const productSchema = z.object({
  name: z.string().min(1),
  category_id: z.string().optional().nullable(), // BARIS INI YANG HILANG TADI
  description: z.string().min(1), // NOT NULL
  details: z.string().optional().nullable(),
  price: z.number().min(0),
  promo_price: z.number().min(0).optional().nullable(),
  is_promo: z.boolean().optional(),
  image_url: z.string().min(1), // NOT NULL
  badge: z.string().optional().nullable(),
  is_featured: z.boolean().optional(),
  seo_title: z.string().optional().nullable(),
  seo_description: z.string().optional().nullable(),
  images: z.array(z.string()).optional().nullable(),
  video_url: z.string().optional().nullable(),
});

export async function GET() {
  try {
    // Mencoba join dengan nama tabel 'categories'
    const { data, error } = await supabase
      .from('products')
      .select('*, categories!category_id(name)')
      .order('created_at', { ascending: false });

    if (error) throw error;

    const products = data.map(p => {
      // Supabase bisa mengembalikan array atau objek tunggal tergantung versi/config
      const categoryObj = Array.isArray(p.categories) ? p.categories[0] : p.categories;

      let imagesArray: string[] = []
      if (p.images) {
        if (Array.isArray(p.images)) {
          imagesArray = p.images
        } else if (typeof p.images === 'string') {
          try {
            imagesArray = JSON.parse(p.images)
          } catch (e) {
            imagesArray = []
          }
        }
      }

      return {
        ...p,
        category: categoryObj?.name || 'Uncategorized',
        image: p.image_url,
        images: imagesArray
      };
    });

    return NextResponse.json(products);
  } catch (error: any) {
    console.error('Fetch Products Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const authHeader = request.headers.get('authorization');
  const internalSecret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const isInternalTest = authHeader === `Bearer ${internalSecret}`;

  const user = await checkAuth();
  if (!user && !isInternalTest) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id } = body;

    const finalCategoryId = body.category_id || null;

    // Pembersihan data sesuai kolom di SQL Bos
    const cleanData = {
      name: body.name,
      category_id: finalCategoryId,
      description: body.description || '-', // Harus ada
      details: body.details || '',
      price: Number(body.price || 0),
      promo_price: body.promo_price ? Number(body.promo_price) : null,
      is_promo: Boolean(body.is_promo),
      image_url: body.image || body.image_url || '', // Harus ada
      badge: body.badge || null,
      is_featured: Boolean(body.is_featured),
      seo_title: body.seo_title || null,
      seo_description: body.seo_description || null,
      images: Array.isArray(body.images) ? body.images : [],
      video_url: body.video_url || null
    };

    const validation = productSchema.safeParse(cleanData);
    if (!validation.success) {
      return NextResponse.json({ error: 'Validation failed', details: validation.error.format() }, { status: 400 });
    }

    // Hanya kirim field yang ADA di database SQL Bos
    const payload = validation.data;
    let result;

    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id || '');

    if (id && isUUID) {
      result = await supabase.from('products').update(payload).eq('id', id);
    } else {
      result = await supabase.from('products').insert([payload]);
    }

    if (result.error) {
      console.error('Supabase Product Error:', result.error);
      return NextResponse.json({ error: result.error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authHeader = request.headers.get('authorization');
  const internalSecret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const isInternalTest = authHeader === `Bearer ${internalSecret}`;

  if (!(await checkAuth()) && !isInternalTest) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });

    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
