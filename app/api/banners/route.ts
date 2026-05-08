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
    return NextResponse.json(db.banners);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read DB' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const banner = await request.json();
    const db = await getDB();
    
    if (banner.id) {
      const index = db.banners.findIndex((b: any) => b.id.toString() === banner.id.toString());
      if (index !== -1) {
        db.banners[index] = { ...db.banners[index], ...banner };
      }
    } else {
      const newBanner = {
        ...banner,
        id: Date.now()
      };
      db.banners.push(newBanner);
    }
    
    await saveDB(db);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save banner' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const db = await getDB();
    
    db.banners = db.banners.filter((b: any) => b.id.toString() !== id);
    
    await saveDB(db);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete banner' }, { status: 500 });
  }
}
