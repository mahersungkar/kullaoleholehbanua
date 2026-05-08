import { DUMMY_SITE_CONTENT } from './dummy-data'

export interface CuratedSectionContent {
  title1: string
  title2: string
  description: string
  img_left: string
  img_right: string
  img_center: string
  badge_text: string
  [key: string]: string
}

export interface PesonaSectionContent {
  hashtag: string
  title_main: string
  title_gold: string
  description1: string
  description2: string
  features: string[]
  images: string[]
}

export async function getSiteContent(key: string) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/site-content`, { cache: 'no-store' });
    if (!res.ok) throw new Error();
    const data = await res.json();
    return data[key] || (DUMMY_SITE_CONTENT as any)[key];
  } catch (error) {
    return (DUMMY_SITE_CONTENT as any)[key] || null;
  }
}

export async function updateSiteContent(key: string, content: unknown) {
  try {
    const res = await fetch('/api/site-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, content })
    });
    if (!res.ok) throw new Error('Failed to update');
    return await res.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
}
