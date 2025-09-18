import SectionHeading from '@/components/SectionHeading';
import AwardBadge from '@/components/AwardBadge';

export const metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container max-w-4xl">
        <div className="flex items-center justify-center mb-6"><AwardBadge /></div>
        <SectionHeading eyebrow="Our Story" title="A Gallery of Southern Thai Heritage" />
        <div className="prose prose-invert prose-gold max-w-none mt-8">
          <p>
            BUCHA Gallery & Restaurant celebrates the flavours of Pak-Phanang, Nakhon Si Thammarat.
            Our kitchen embraces family recipes, bold southern spices and the warmth of Thai hospitality.
          </p>
          <p>
            The dining room is also a gallery—curated antiques, textures and artworks from Thailand
            create a sense of discovery with every visit. Whether you are a local or a traveller, we
            welcome you to share in our culture through food.
          </p>
        </div>
      </div>
    </section>
  );
}
