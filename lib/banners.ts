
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
    const isClient = typeof window !== 'undefined';
    const baseUrl = isClient ? '' : (
      process.env.NEXT_PUBLIC_SITE_URL || 
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
    );
    const res = await fetch(`${baseUrl}/api/banners`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    
    // Filter data yang tidak valid
    const validData = data.filter((b: any) => !(b.image_url || b.image)?.includes('test.com'));

    // Map database fields to frontend fields
    return validData.map((b: any) => ({ 
      ...b,
      image: b.image_url || b.image,
      link: b.link_url || b.link,
      buttonText: b.button_text || b.buttonText
    }));
  } catch (error) {
    return [];
  }
}
