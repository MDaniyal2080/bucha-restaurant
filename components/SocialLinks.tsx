"use client";
import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';
import { SITE } from '@/lib/site';

export default function SocialLinks({ className = '', showLabels = false }: { className?: string; showLabels?: boolean }) {
  const items = [
    { href: SITE.instagram, label: 'Instagram', Icon: Instagram },
    { href: SITE.facebook, label: 'Facebook', Icon: Facebook },
    { href: `tel:${SITE.phoneHref}`, label: 'Call', Icon: Phone },
    { href: `mailto:${SITE.email}`, label: 'Email', Icon: Mail },
    { href: SITE.mapUrl, label: 'Map', Icon: MapPin },
  ];
  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener' : undefined} className="group inline-flex items-center gap-2 text-gold-300 hover:text-gold-100 transition-colors">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-white/5 border border-jade-700 group-hover:border-gold-400/50">
            <Icon className="size-5" />
          </span>
          {showLabels && <span className="text-sm font-medium">{label}</span>}
        </a>
      ))}
    </div>
  );
}
