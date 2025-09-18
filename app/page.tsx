import Hero from '@/components/Hero';
import SectionHeading from '@/components/SectionHeading';
import MenuCard from '@/components/MenuCard';
import GalleryGrid from '@/components/GalleryGrid';
import AwardBadge from '@/components/AwardBadge';
import { SIGNATURE_MENU, GALLERY_IMAGES } from '@/lib/site';
import Link from 'next/link';
import Script from 'next/script';
import { SITE } from '@/lib/site';
import AwardsPress from '@/components/AwardsPress';
import InstagramFeed from '@/components/InstagramFeed';

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: SITE.name,
    description: SITE.description,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.addressLine1,
      addressLocality: 'Phuket',
      addressRegion: 'Phuket',
      addressCountry: 'TH',
    },
    url: 'https://bucha.example.com',
    servesCuisine: ['Thai', 'Southern Thai'],
    sameAs: [SITE.instagram, SITE.facebook],
  };
  return (
    <>
      <Script id="ld-json" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />

      <section className="section">
        <div className="container">
          <div className="flex items-center justify-center mb-8"><AwardBadge /></div>
          <SectionHeading eyebrow="Signature" title="Dishes We Are Known For" subtitle="A curated selection of soulful Southern Thai recipes." />
          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {Object.entries(SIGNATURE_MENU).flatMap(([_, items]) => items).map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/menu" className="btn-ghost">See Full Menu</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Experience" title="A Gallery of Flavours" subtitle="Antiques, textures and a warm Southern welcome." />
          <div className="mt-10">
            <GalleryGrid images={GALLERY_IMAGES} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Awards & Press" title="Recognitions and features" />
          <div className="mt-10">
            <AwardsPress />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Instagram" title="Latest from Instagram" />
          <div className="mt-10">
            <InstagramFeed count={6} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <SectionHeading eyebrow="Reservations" title="Join Us for Dinner" subtitle="Book a table and discover Phuket's Southern Thai heart." />
          <div className="mt-8 flex justify-center">
            <Link href="/contact" className="btn-ghost mr-3">Contact</Link>
            <Link href="tel:+66611765562" className="btn-primary">Call to Reserve</Link>
          </div>
        </div>
      </section>
    </>
  );
}
