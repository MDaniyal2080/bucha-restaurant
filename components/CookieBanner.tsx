"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Route } from 'next';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = typeof document !== 'undefined' && document.cookie.includes('cookie-consent=1');
    setVisible(!consent);
  }, []);

  const accept = () => {
    document.cookie = `cookie-consent=1; path=/; max-age=${60 * 60 * 24 * 365}`;
    setVisible(false);
  };

  if (!visible) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] w-[95%] md:w-auto">
      <div className="card p-4 md:p-5 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
        <p className="text-sm text-white/85">
          We use cookies to enhance your site experience and analyze traffic. Read our{' '}
          <Link href={'/privacy' as Route} className="text-gold-300 hover:underline">privacy policy</Link>.
        </p>
        <div className="flex gap-2">
          <button className="btn-ghost" onClick={() => setVisible(false)}>Close</button>
          <button className="btn-primary" onClick={accept}>Accept</button>
        </div>
      </div>
    </div>
  );
}
