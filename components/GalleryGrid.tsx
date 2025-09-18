import Image from 'next/image';

export default function GalleryGrid({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
      {images.map((img, idx) => (
        <div key={idx} className={`overflow-hidden rounded-xl ${idx % 5 === 0 ? 'col-span-2' : ''}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img.src} alt={img.alt} className="w-full h-48 md:h-64 object-cover hover:scale-105 transition-transform duration-500" />
        </div>
      ))}
    </div>
  );
}
