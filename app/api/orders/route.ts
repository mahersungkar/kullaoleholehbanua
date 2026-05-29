export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { supabaseAdmin as supabase } from '@/lib/supabase-admin';
import { checkAuth } from '@/lib/api-auth';
import { z } from 'zod';

const orderSchema = z.object({
  customer: z.object({
    name: z.string().min(1),
    phone: z.string().min(1),
    address: z.string().min(1),
  }).optional(),
  customer_name: z.string().min(1).optional(),
  customer_phone: z.string().min(1).optional(),
  customer_address: z.string().min(1).optional(),
  items: z.array(z.object({
    product_id: z.string().uuid().optional(),
    id: z.string().optional(),
    name: z.string().optional(),
    product_name: z.string().optional(),
    quantity: z.number().int().min(1),
    price: z.number().min(0),
  })).min(1),
  total: z.number().min(0).optional(),
  total_amount: z.number().min(0).optional(),
  status: z.enum(['pending', 'processing', 'completed', 'cancelled']).optional().default('pending'),
  notes: z.string().optional().nullable(),
});

export async function GET(request: Request) {
  // Internal Health Check Bypass (Hanya untuk skrip tester internal)
  const authHeader = request.headers.get('authorization');
  const internalSecret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const isInternalTest = authHeader === `Bearer ${internalSecret}`;

  const user = await checkAuth();
  if (!user && !isInternalTest) {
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
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate
    const validation = orderSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({
        error: 'Validation failed',
        details: validation.error.format()
      }, { status: 400 });
    }

    const orderData = validation.data;

    // 1. Insert order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert([{
        customer_name: orderData.customer?.name || orderData.customer_name,
        customer_phone: orderData.customer?.phone || orderData.customer_phone,
        customer_address: orderData.customer?.address || orderData.customer_address,
        total_amount: orderData.total || orderData.total_amount,
        status: orderData.status,
        notes: orderData.notes
      }])
      .select()
      .single();

    if (orderError) throw orderError;

    // 2. Insert order items
    const items = orderData.items.map((item: any) => ({
      order_id: order.id,
      product_id: item.product_id || item.id,
      product_name: item.product_name || item.name,
      quantity: item.quantity,
      price: item.price
    }));

    const { error: itemsError } = await supabase.from('order_items').insert(items);
    if (itemsError) throw itemsError;

    return NextResponse.json({ success: true, orderId: order.id });
  } catch (error: any) {
    console.error('Order creation error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const user = await checkAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { id, status } = await request.json();
    const { error } = await supabase.from('orders').update({ status }).eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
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
    const { error } = await supabase.from('orders').delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

