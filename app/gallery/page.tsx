import SectionHeading from '@/components/SectionHeading';
import GalleryGrid from '@/components/GalleryGrid';
import { GALLERY_IMAGES } from '@/lib/site';

export const metadata = { title: 'Gallery' };

export default function GalleryPage() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Gallery" title="Inside BUCHA" subtitle="A glimpse into our space and dishes." />
        <div className="mt-10">
          <GalleryGrid images={GALLERY_IMAGES.concat(GALLERY_IMAGES)} />
        </div>
      </div>
    </section>
  );
}
