"use client";
import { useI18n } from './I18nProvider';

export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang } = useI18n();
  return (
    <div className={`inline-flex items-center gap-1 ${className}`} role="group" aria-label="Language switcher">
      <button
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${lang === 'en' ? 'bg-white/10 text-gold-200' : 'text-white/70 hover:text-white'}`}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
      <button
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${lang === 'th' ? 'bg-white/10 text-gold-200' : 'text-white/70 hover:text-white'}`}
        onClick={() => setLang('th')}
        aria-pressed={lang === 'th'}
      >
        TH
      </button>
    </div>
  );
}
