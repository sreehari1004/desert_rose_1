'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from '@/hooks/useTranslation';
import { PoultryIcon, BeefIcon, SeafoodIcon, FilipinoIcon, DryFoodIcon, ChilledIcon } from '@/components/Icons';
import React from 'react';

const CATEGORIES = [
  { key: 'poultry', href: '/products/poultry', Icon: PoultryIcon, img: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=600&q=80' },
  { key: 'beef', href: '/products/beef', Icon: BeefIcon, img: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=600&q=80' },
  { key: 'seafood', href: '/products/seafood', Icon: SeafoodIcon, img: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=600&q=80' },
  { key: 'filipino', href: '/products/filipino', Icon: FilipinoIcon, img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80' },
  { key: 'dryFood', href: '/products/dry-food', Icon: DryFoodIcon, img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80' },
  { key: 'chilled', href: '/products/chilled', Icon: ChilledIcon, img: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=600&q=80' },
];

export default function ProductsPage() {
  const { t } = useTranslation();
  const pp = (key: string) => t(`productsPage.${key}`) as string;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=1920&q=80"
            alt="Frozen food products display"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy/70" />
        </div>
        <div className="relative z-10 text-center page-container">
          <p className="section-label text-teal/90 mb-4">Desert Rose General Trading</p>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white tracking-tight">{pp('heroHeadline')}</h1>
          <p className="text-lg text-white/60 mt-4 font-body">{pp('heroSub')}</p>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-24 lg:py-32">
        <div className="page-container">
          <div className="text-center mb-16">
            <p className="section-label mb-4">{pp('label')}</p>
            <h2 className="section-heading">{pp('headline')}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map(({ key, href, Icon, img }) => {
              const cat = t(`categories.${key}`) as { name: string; desc: string };
              return (
                <Link
                  key={key}
                  href={href}
                  className="group relative rounded-lg overflow-hidden aspect-[4/3] product-card border border-neutral-200/80"
                >
                  <Image
                    src={img}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="w-10 h-10 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center text-white mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white mb-1">{cat.name}</h3>
                    <p className="text-sm text-white/60 mb-3">{cat.desc}</p>
                    <span className="text-sm font-heading font-semibold text-teal inline-flex items-center gap-1.5 group-hover:gap-3 transition-all">
                      {pp('viewCategory')}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
