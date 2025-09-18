"use client";
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';
import LanguageSwitcher from './LanguageSwitcher';
import { useI18n } from './I18nProvider';
import { useEffect, useState } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';

const routes = ['/', '/menu', '/gallery', '/about', '/contact'] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { dict } = useI18n();
  const labels = [dict.nav.home, dict.nav.menu, dict.nav.gallery, dict.nav.about, dict.nav.contact];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // lock scroll when menu open
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close the mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <nav className="navglass" role="navigation" aria-label="Main">
      <div className="container flex items-center justify-between py-3 gap-4">
        <Link className="flex items-center gap-3" href="/">
          <Image src="/brand/logo.svg" width={40} height={40} alt="BUCHA" priority />
          <div className="leading-tight">
            <div className="display-font text-xl tracking-wide gold-text">{SITE.shortName}</div>
            <div className="text-xs text-gold-200/70 hidden md:block">Gallery & Restaurant</div>
          </div>
        </Link>

        <ul className="hidden md:flex items-center gap-1" role="menubar">
          {routes.map((href, i) => (
            <li key={href} role="none">
              <Link
                role="menuitem"
                aria-current={pathname === href ? 'page' : undefined}
                href={href}
                className={`px-3 py-2 rounded-full text-sm font-medium hover:bg-white/5 transition-colors ${pathname === href ? 'text-gold-300' : 'text-white/85'}`}
              >
                {labels[i]}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block mr-1"><LanguageSwitcher /></div>
          <a href={`tel:${SITE.phoneHref}`} className="btn-primary hidden lg:inline-flex px-4 py-2 text-sm">
            {dict.cta.reserve}
          </a>
          <Link href="/menu" className="btn-ghost hidden lg:inline-flex px-4 py-2 text-sm">{dict.cta.viewMenu}</Link>
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden btn-ghost px-3 py-2"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <MenuIcon className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[60] transition ${open ? 'visible' : 'invisible'}`}
        aria-hidden={!open}
        aria-modal={open}
      >
        <div className={`absolute inset-0 bg-black/60 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} onClick={() => setOpen(false)} />
        <div
          className={`absolute top-0 left-0 right-0 origin-top bg-jade-900/95 border-b border-jade-700/60 shadow-elevated backdrop-blur rounded-b-2xl
          transition-transform duration-300 ${open ? 'translate-y-0' : '-translate-y-full'}`}
        >
          <div className="container py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Image src="/brand/logo.svg" width={36} height={36} alt="BUCHA" />
                <div className="display-font text-lg gold-text">{SITE.shortName}</div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="btn-ghost px-3 py-2">
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-4 space-y-2">
              {routes.map((href, i) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`block px-3 py-3 rounded-xl text-base font-medium hover:bg-white/5 ${pathname === href ? 'text-gold-300' : 'text-white/90'}`}
                  >
                    {labels[i]}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a href={`tel:${SITE.phoneHref}`} className="btn-primary">{dict.cta.reserve}</a>
              <Link href="/menu" className="btn-ghost">{dict.cta.viewMenu}</Link>
              <LanguageSwitcher />
            </div>
            <div className="h-2" />
          </div>
        </div>
      </div>
    </nav>
  );
}
