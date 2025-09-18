import SectionHeading from '@/components/SectionHeading';
import MenuCard from '@/components/MenuCard';
import { SIGNATURE_MENU } from '@/lib/site';

export const metadata = {
  title: 'Menu',
};

export default function MenuPage() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Our Menu" title="Southern Thai Classics & Signatures" subtitle="Please ask our team about seasonal dishes and spice levels." />
        <div className="grid md:grid-cols-2 gap-5 mt-10">
          {Object.entries(SIGNATURE_MENU).map(([group, items]) => (
            <div key={group}>
              <h3 className="display-font text-2xl text-gold-200 mb-3">{group}</h3>
              <div className="space-y-4">
                {items.map((item) => (
                  <MenuCard key={item.name} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
