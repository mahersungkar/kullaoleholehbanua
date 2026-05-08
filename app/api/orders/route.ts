import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'lib', 'mock-db.json');

// In-memory fallback for Vercel read-only environments
let inMemoryOrders: any[] = [];

async function getDB() {
  try {
    const data = await fs.readFile(DB_PATH, 'utf8');
    const db = JSON.parse(data);
    inMemoryOrders = db.orders || [];
    return db;
  } catch (error) {
    console.warn('Failed to read from mock-db.json, using in-memory fallback.');
    return { orders: inMemoryOrders };
  }
}

async function saveDB(data: any) {
  inMemoryOrders = data.orders || [];
  try {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
  } catch (error) {
    console.warn('Failed to write to mock-db.json, data saved in memory only.');
  }
}

export async function GET() {
  try {
    const db = await getDB();
    return NextResponse.json(db.orders || []);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read orders' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const orderData = await request.json();
    const newOrderId = `ord-${Date.now()}`;
    
    const db = await getDB();
    if (!db.orders) db.orders = [];
    
    const newOrder = {
      id: newOrderId,
      created_at: new Date().toISOString(),
      ...orderData,
      status: 'pending'
    };
    
    db.orders.push(newOrder);
    await saveDB(db);
    
    return NextResponse.json({ success: true, orderId: newOrderId });
  } catch (error) {
    console.error('Failed to log order:', error);
    return NextResponse.json({ error: 'Failed to log order' }, { status: 500 });
  }
}
