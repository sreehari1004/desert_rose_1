'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from '@/hooks/useTranslation';
import { RestaurantIcon, CartIcon, HotelIcon, StoreIcon, FactoryIcon } from '@/components/Icons';
import React from 'react';

const SEGMENTS = [
  { Icon: RestaurantIcon },
  { Icon: CartIcon },
  { Icon: HotelIcon },
  { Icon: StoreIcon },
  { Icon: FactoryIcon },
];

export default function WhoWeServePage() {
  const { t } = useTranslation();
  const sp = (key: string) => t(`servePage.${key}`) as string;
  const segments = t('servePage.segments') as Array<{ title: string; desc: string }>;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80"
            alt="Restaurant kitchen food preparation"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy/70" />
        </div>
        <div className="relative z-10 text-center page-container">
          <p className="section-label text-teal/90 mb-4">Desert Rose General Trading</p>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white tracking-tight">{sp('heroHeadline')}</h1>
          <p className="text-lg text-white/60 mt-4 font-body">{sp('heroSub')}</p>
        </div>
      </section>

      {/* Segments */}
      <section className="py-24 lg:py-32">
        <div className="page-container">
          <div className="text-center mb-16">
            <p className="section-label mb-4">{sp('label')}</p>
            <h2 className="section-heading">{sp('headline')}</h2>
          </div>

          <div className="space-y-6">
            {Array.isArray(segments) && segments.map((segment, i) => (
              <div
                key={i}
                className="frost-card rounded-lg border border-neutral-200/80 p-8 md:p-10 flex flex-col md:flex-row gap-6 items-start hover:border-teal/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-teal/10 flex items-center justify-center text-teal flex-shrink-0">
                  {SEGMENTS[i] && React.createElement(SEGMENTS[i].Icon, { className: 'w-7 h-7' })}
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-navy mb-3">{segment.title}</h3>
                  <p className="text-neutral-600 text-base leading-relaxed">{segment.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20">
        <div className="page-container text-center">
          <p className="section-label text-teal/80 mb-4">{sp('ctaLabel')}</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">{sp('ctaHeadline')}</h2>
          <p className="text-white/60 text-base mb-8 max-w-xl mx-auto">{sp('ctaBody')}</p>
          <Link href="/contact" className="btn-primary text-base px-9 py-3.5">
            {sp('ctaButton')}
          </Link>
        </div>
      </section>
    </>
  );
}
