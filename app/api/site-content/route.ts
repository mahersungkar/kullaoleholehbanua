import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { DUMMY_SITE_CONTENT } from '@/lib/dummy-data';

const DB_PATH = path.join(process.cwd(), 'lib', 'mock-db.json');

async function getDB() {
  try {
    const data = await fs.readFile(DB_PATH, 'utf8');
    const db = JSON.parse(data);
    if (!db.site_content) {
      db.site_content = DUMMY_SITE_CONTENT;
      await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
    }
    return db;
  } catch (err) {
    return { site_content: DUMMY_SITE_CONTENT };
  }
}

async function saveDB(data: any) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
}

export async function GET() {
  try {
    const db = await getDB();
    return NextResponse.json(db.site_content || DUMMY_SITE_CONTENT);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read DB' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = await getDB();
    
    // Body should be { key: 'pesona_section', content: {...} }
    const { key, content } = body;
    
    if (key && content) {
      if (!db.site_content) db.site_content = {};
      db.site_content[key] = content;
      await saveDB(db);
      return NextResponse.json({ success: true, site_content: db.site_content });
    }
    
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update site content' }, { status: 500 });
  }
}
