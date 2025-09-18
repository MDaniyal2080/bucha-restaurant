import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Cormorant_Garamond, Sarabun } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SITE } from '@/lib/site';
import I18nProvider from '@/components/I18nProvider';
import Analytics from '@/components/Analytics';
import CookieBanner from '@/components/CookieBanner';
import { getSiteUrl } from '@/lib/env';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-display',
});

const body = Sarabun({
  subsets: ['latin', 'thai'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | Phuket Dining`,
    template: `%s | ${SITE.shortName}`,
  },
  description: SITE.description,
  keywords: ['Southern Thai', 'Phuket restaurant', 'Authentic Thai food', 'Gallery restaurant'],
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    type: 'website',
    url: getSiteUrl(),
    siteName: SITE.name,
    images: [
      {
        url: '/brand/og.svg',
        width: 1200,
        height: 630,
        alt: `${SITE.name} Open Graph`,
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.name,
    description: SITE.description,
    images: ['/brand/og.svg'],
  },
  icons: {
    icon: '/brand/favicon.svg',
  },
  metadataBase: new URL(getSiteUrl()),
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#0a574a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} body-font`}>
      <body className="min-h-screen bg-jade-900 text-white">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:bg-jade-800/90 focus:text-white focus:px-4 focus:py-2 focus:rounded">
          Skip to content
        </a>
        <I18nProvider>
          <Navbar />
          <main id="main-content" role="main" className="pt-20">{children}</main>
          <Footer />
          <CookieBanner />
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
