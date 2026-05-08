import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'lib', 'mock-db.json');

async function getDB() {
  const data = await fs.readFile(DB_PATH, 'utf8');
  return JSON.parse(data);
}

export async function GET() {
  try {
    const db = await getDB();
    return NextResponse.json(db.categories);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read DB' }, { status: 500 });
  }
}
