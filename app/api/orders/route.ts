export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabase-admin';
import { checkAuth } from '@/lib/api-auth';
import { serverError } from '@/lib/api-error';
import { rateLimit, getClientIp } from '@/lib/rate-limit';
import { z } from 'zod';

// Nomor HP Indonesia: 08xx / 628xx / +628xx
const phoneSchema = z.string().trim().transform(v => v.replace(/[\s-]/g, '')).pipe(z.string().regex(/^(\+?62|0)8\d{7,12}$/));

// Harga, total, dan status TIDAK diterima dari client — semuanya ditentukan server.
const orderSchema = z.object({
  customer: z.object({
    name: z.string().trim().min(1).max(100),
    phone: phoneSchema,
    address: z.string().trim().min(1).max(500),
  }).optional(),
  customer_name: z.string().trim().min(1).max(100).optional(),
  customer_phone: phoneSchema.optional(),
  customer_address: z.string().trim().min(1).max(500).optional(),
  items: z.array(z.object({
    product_id: z.string().uuid().optional(),
    id: z.string().uuid().optional(),
    quantity: z.number().int().min(1).max(999),
  })).min(1).max(50),
  notes: z.string().max(1000).optional().nullable(),
});

const ORDER_STATUSES = ['pending', 'processing', 'completed', 'cancelled'] as const;

export async function GET() {
  const user = await checkAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .order('created_at', { ascending: false });

    if (error) throw error;

    const orders = data.map(o => ({
      id: o.id,
      created_at: o.created_at,
      customer: {
        name: o.customer_name,
        phone: o.customer_phone,
        address: o.customer_address
      },
      items: o.order_items,
      total: o.total_amount,
      status: o.status,
      notes: o.notes
    }));

    return NextResponse.json(orders);
  } catch (error) {
    return serverError(error, 'GET /api/orders');
  }
}

export async function POST(request: Request) {
  // Maks 5 pesanan per menit per IP
  if (!rateLimit(`order:${getClientIp(request)}`, 5, 60_000)) {
    return NextResponse.json({ error: 'Terlalu banyak permintaan, coba lagi sebentar.' }, { status: 429 });
  }

  try {
    const body = await request.json();

    const validation = orderSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({
        error: 'Validation failed',
        details: validation.error.format()
      }, { status: 400 });
    }

    const orderData = validation.data;
    const customerName = orderData.customer?.name || orderData.customer_name;
    const customerPhone = orderData.customer?.phone || orderData.customer_phone;
    const customerAddress = orderData.customer?.address || orderData.customer_address;
    if (!customerName || !customerPhone || !customerAddress) {
      return NextResponse.json({ error: 'Data pelanggan tidak lengkap' }, { status: 400 });
    }

    // Gabungkan item dengan produk yang sama
    const quantities = new Map<string, number>();
    for (const item of orderData.items) {
      const productId = item.product_id || item.id;
      if (!productId) {
        return NextResponse.json({ error: 'Produk tidak valid' }, { status: 400 });
      }
      quantities.set(productId, (quantities.get(productId) || 0) + item.quantity);
    }

    // 1. Ambil harga resmi dari database
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('id, name, price, promo_price, is_promo')
      .in('id', [...quantities.keys()]);

    if (productsError) throw productsError;
    if (!products || products.length !== quantities.size) {
      return NextResponse.json({ error: 'Beberapa produk tidak ditemukan' }, { status: 400 });
    }

    const items = products.map(p => ({
      product_id: p.id,
      product_name: p.name,
      quantity: quantities.get(p.id)!,
      price: p.is_promo && p.promo_price ? Number(p.promo_price) : Number(p.price),
    }));
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // 2. Insert order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert([{
        customer_name: customerName,
        customer_phone: customerPhone,
        customer_address: customerAddress,
        total_amount: total,
        status: 'pending',
        notes: orderData.notes
      }])
      .select()
      .single();

    if (orderError) throw orderError;

    // 3. Insert order items — jika gagal, batalkan order agar tidak ada order kosong
    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(items.map(item => ({ ...item, order_id: order.id })));

    if (itemsError) {
      await supabase.from('orders').delete().eq('id', order.id);
      throw itemsError;
    }

    return NextResponse.json({ success: true, orderId: order.id, total, items });
  } catch (error) {
    return serverError(error, 'POST /api/orders');
  }
}

export async function PATCH(request: Request) {
  const user = await checkAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { id, status } = await request.json();
    if (!id || !ORDER_STATUSES.includes(status)) {
      return NextResponse.json({ error: 'Status tidak valid' }, { status: 400 });
    }
    const { error } = await supabase.from('orders').update({ status }).eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    return serverError(error, 'PATCH /api/orders');
  }
}

export async function DELETE(request: Request) {
  const user = await checkAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });

    const { error } = await supabase.from('orders').delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    return serverError(error, 'DELETE /api/orders');
  }
}
