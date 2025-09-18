"use client";
import { useEffect, useState } from 'react';

type IgItem = { id: string; media_url: string; permalink?: string };

export default function InstagramFeed({ count = 6 }: { count?: number }) {
  const [items, setItems] = useState<IgItem[] | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch(`/api/instagram?count=${count}`)
      .then((r) => r.json())
      .then((d) => {
        if (mounted) setItems(d.items || []);
      })
      .catch(() => setItems([]));
    return () => {
      mounted = false;
    };
  }, [count]);

  if (!items) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="animate-pulse aspect-square rounded-xl bg-white/5" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
      {items.map((it) => (
        <a key={it.id} href={it.permalink || '#'} target={it.permalink ? '_blank' : undefined} rel={it.permalink ? 'noopener' : undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={it.media_url} alt="Instagram image" className="w-full aspect-square object-cover rounded-xl hover:opacity-90 transition" />
        </a>
      ))}
    </div>
  );
}
