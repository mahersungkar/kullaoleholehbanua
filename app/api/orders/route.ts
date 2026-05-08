import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'lib', 'mock-db.json');

async function getDB() {
  const data = await fs.readFile(DB_PATH, 'utf8');
  return JSON.parse(data);
}

async function saveDB(data: any) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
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
    const db = await getDB();
    
    if (!db.orders) db.orders = [];
    
    const newOrder = {
      id: `ord-${Date.now()}`,
      created_at: new Error().stack?.includes('POST') ? new Date().toISOString() : new Date().toISOString(), // Hack for timestamp
      ...orderData,
      status: 'pending'
    };
    
    db.orders.push(newOrder);
    await saveDB(db);
    
    return NextResponse.json({ success: true, orderId: newOrder.id });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to log order' }, { status: 500 });
  }
}
