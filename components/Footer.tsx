import Link from 'next/link';
import SocialLinks from './SocialLinks';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-10 py-12">
        <div>
          <h3 className="display-font text-2xl gold-text">{SITE.shortName}</h3>
          <p className="text-white/80 mt-3 max-w-sm">{SITE.description}</p>
          <SocialLinks className="mt-5" />
        </div>
        <div>
          <h4 className="font-semibold text-gold-200">Visit</h4>
          <address className="not-italic mt-2 text-white/80">
            {SITE.addressLine1}
            <br />
            {SITE.addressLine2}
          </address>
          <div className="mt-3 space-y-1 text-white/80">
            <div>
              Phone: <a className="text-gold-300 hover:underline" href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
            </div>
            <div>
              Email: <a className="text-gold-300 hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>
            <div>
              <a className="text-gold-300 hover:underline" href={SITE.mapUrl} target="_blank" rel="noopener">Open in Maps</a>
            </div>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-gold-200">Opening Hours</h4>
          <ul className="mt-2 space-y-1 text-white/80">
            {SITE.openingHours.map((h) => (
              <li key={h.day} className="flex justify-between border-b border-white/5 py-1">
                <span>{h.day}</span>
                <span>{h.hours}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-white/60 text-sm">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
