import { NextRequest, NextResponse } from 'next/server';

// Simple Instagram feed proxy. If environment variables are not provided,
// it returns placeholder images to keep the UI looking premium.
// Provide these env vars to enable real data:
// - INSTAGRAM_USER_ID
// - INSTAGRAM_ACCESS_TOKEN (Basic Display API long-lived token)
// Docs: https://developers.facebook.com/docs/instagram-basic-display-api/

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const count = Math.min(Number(searchParams.get('count') || '6'), 12);

  const userId = process.env.INSTAGRAM_USER_ID;
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  try {
    if (userId && token) {
      const fields = 'id,media_url,permalink,media_type,thumbnail_url';
      const url = `https://graph.instagram.com/${userId}/media?fields=${fields}&access_token=${token}&limit=${count}`;
      const res = await fetch(url, { next: { revalidate: 300 } });
      if (!res.ok) throw new Error('IG fetch failed');
      const data = await res.json();
      const items = (data.data || [])
        .filter((m: any) => m.media_url || m.thumbnail_url)
        .slice(0, count)
        .map((m: any) => ({ id: m.id, media_url: m.media_url || m.thumbnail_url, permalink: m.permalink }));
      return NextResponse.json({ items });
    }
  } catch (e) {
    // fall through to placeholders
  }

  // Placeholders if no credentials or request failed
  const placeholders = [
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1559563362-c667ba5f5480?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop'
  ].slice(0, count).map((src, i) => ({ id: String(i), media_url: src }));

  return NextResponse.json({ items: placeholders });
}
