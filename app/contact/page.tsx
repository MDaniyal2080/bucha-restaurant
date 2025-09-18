import SectionHeading from '@/components/SectionHeading';
import SocialLinks from '@/components/SocialLinks';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Contact & Reservations' };

export default function ContactPage() {
  const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(SITE.addressLine1 + ' ' + SITE.addressLine2)}&output=embed`;
  return (
    <section className="section">
      <div className="container grid md:grid-cols-2 gap-8 items-start">
        <div>
          <SectionHeading eyebrow="Contact" title="Reserve a Table" />
          <div className="card p-6 mt-6 space-y-3">
            <div>Phone: <a className="text-gold-300 hover:underline" href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a></div>
            <div>Email: <a className="text-gold-300 hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            <div>
              Address: <a className="text-gold-300 hover:underline" href={SITE.mapUrl} target="_blank">{SITE.addressLine1}, {SITE.addressLine2}</a>
            </div>
            <div className="pt-2">
              <SocialLinks showLabels />
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-gold-200 font-semibold">Opening Hours</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1">
              {SITE.openingHours.map((h) => (
                <li key={h.day} className="flex justify-between text-white/80">
                  <span>{h.day}</span>
                  <span>{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card overflow-hidden">
          <iframe src={mapEmbed} title="Map" className="w-full h-[420px] rounded-2xl" loading="lazy"></iframe>
        </div>
      </div>
    </section>
  );
}
