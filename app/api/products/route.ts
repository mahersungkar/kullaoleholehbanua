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
    return NextResponse.json(db.products);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read DB' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const product = await request.json();
    const db = await getDB();
    
    if (product.id) {
      // Update
      const index = db.products.findIndex((p: any) => p.id === product.id);
      if (index !== -1) {
        db.products[index] = { ...db.products[index], ...product };
      }
    } else {
      // Create
      const newProduct = {
        ...product,
        id: `prod-${Date.now()}`
      };
      db.products.push(newProduct);
    }
    
    await saveDB(db);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save product' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const db = await getDB();
    
    db.products = db.products.filter((p: any) => p.id !== id);
    
    await saveDB(db);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
