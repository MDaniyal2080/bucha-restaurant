"use client";
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { motion } from 'framer-motion';
import { useI18n } from './I18nProvider';
import Image from 'next/image';

export default function Hero() {
  const { dict } = useI18n();
  return (
    <section className="section pt-28 pb-16 md:pb-24">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="uppercase tracking-widest text-gold-300/80 text-xs">Phuket Dining</div>
          <h1 className="display-font text-4xl md:text-6xl mt-2 leading-tight">
            <span className="gold-text">{SITE.name}</span>
          </h1>
          <p className="text-lg text-white/85 mt-4 max-w-xl">{SITE.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={`tel:${SITE.phoneHref}`} className="btn-primary">{dict.cta.reserve}</Link>
            <Link href="/menu" className="btn-ghost">{dict.cta.exploreMenu}</Link>
          </div>
        </motion.div>
        <motion.div className="card aspect-[4/3] md:aspect-[5/4] p-1" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }}>
          <div className="h-full w-full rounded-xl overflow-hidden relative">
            <Image
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop"
              alt="Southern Thai dishes"
              fill
              className="object-cover scale-105"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
