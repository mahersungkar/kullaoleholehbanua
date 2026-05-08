import { DUMMY_BANNERS } from './dummy-data'

export interface Banner {
  id: string | number
  title1?: string
  title2?: string
  description?: string
  image: string
  link?: string
  buttonText?: string
}
 
export async function getBanners() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/banners`, { cache: 'no-store' });
    if (!res.ok) throw new Error();
    const data = await res.json();
    
    // Map database fields to frontend fields
    return data.map((b: any) => ({ 
      ...b,
      image: b.image_url || b.image,
      link: b.link_url || b.link,
      buttonText: b.button_text || b.buttonText
    }));
  } catch (error) {
    return DUMMY_BANNERS;
  }
}
