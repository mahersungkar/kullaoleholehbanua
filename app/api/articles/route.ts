import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { DUMMY_ARTICLES } from '@/lib/dummy-data';

const DB_PATH = path.join(process.cwd(), 'lib', 'mock-db.json');

async function getDB() {
  try {
    const data = await fs.readFile(DB_PATH, 'utf8');
    const db = JSON.parse(data);
    if (!db.articles) {
      db.articles = DUMMY_ARTICLES;
      await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
    }
    return db;
  } catch (err) {
    return { articles: DUMMY_ARTICLES };
  }
}

async function saveDB(data: any) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
}

export async function GET() {
  try {
    const db = await getDB();
    return NextResponse.json(db.articles || DUMMY_ARTICLES);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read DB' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const article = await request.json();
    const db = await getDB();
    if (!db.articles) db.articles = [];
    
    if (article.id) {
      // Update
      const index = db.articles.findIndex((a: any) => a.id === article.id);
      if (index !== -1) {
        db.articles[index] = { ...db.articles[index], ...article };
      } else {
        db.articles.push(article);
      }
    } else {
      // Create
      const newArticle = {
        ...article,
        id: `art-${Date.now()}`
      };
      db.articles.push(newArticle);
    }
    
    await saveDB(db);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save article' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const db = await getDB();
    
    if (db.articles) {
      db.articles = db.articles.filter((a: any) => a.id !== id);
      await saveDB(db);
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete article' }, { status: 500 });
  }
}
