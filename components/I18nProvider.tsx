"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from '@/lib/dictionaries/en';
import th from '@/lib/dictionaries/th';

type Lang = 'en' | 'th';

type Dict = typeof en;

type Ctx = { lang: Lang; dict: Dict; setLang: (l: Lang) => void };

const I18nCtx = createContext<Ctx | null>(null);

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}

function getCookie(name: string) {
  if (typeof document === 'undefined') return '';
  return document.cookie
    .split('; ')
    .find((row) => row.startsWith(name + '='))
    ?.split('=')[1] ?? '';
}

export default function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    const cookieLang = (decodeURIComponent(getCookie('lang')) || 'en') as Lang;
    setLangState(cookieLang === 'th' ? 'th' : 'en');
  }, []);

  const setLang = (l: Lang) => {
    try {
      document.cookie = `lang=${l}; path=/; max-age=${60 * 60 * 24 * 365}`;
      setLangState(l);
    } catch {}
  };

  const dict = lang === 'th' ? th : en;
  const value = useMemo(() => ({ lang, dict, setLang }), [lang, dict]);

  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}
