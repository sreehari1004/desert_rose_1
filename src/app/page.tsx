'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslation } from '@/hooks/useTranslation';
import {
  StarIcon, PackageIcon, TruckIcon, GlobeIcon,
  PoultryIcon, BeefIcon, SeafoodIcon, FilipinoIcon, DryFoodIcon, ChilledIcon,
  QualityCheckIcon, PricingIcon, TeamIcon, ClockIcon,
  RestaurantIcon, HotelIcon, CartIcon, StoreIcon, FactoryIcon,
} from '@/components/Icons';
import React from 'react';

const CATEGORY_DATA = [
  { key: 'poultry', href: '/products/poultry', Icon: PoultryIcon },
  { key: 'beef', href: '/products/beef', Icon: BeefIcon },
  { key: 'seafood', href: '/products/seafood', Icon: SeafoodIcon },
  { key: 'filipino', href: '/products/filipino', Icon: FilipinoIcon },
  { key: 'dryFood', href: '/products/dry-food', Icon: DryFoodIcon },
  { key: 'chilled', href: '/products/chilled', Icon: ChilledIcon },
];

const WHY_US = [
  { key: 'quality', Icon: QualityCheckIcon },
  { key: 'pricing', Icon: PricingIcon },
  { key: 'team', Icon: TeamIcon },
  { key: 'supply', Icon: ClockIcon },
] as const;

const SERVE_DATA = [
  { key: 'restaurants', Icon: RestaurantIcon },
  { key: 'hotels', Icon: HotelIcon },
  { key: 'supermarkets', Icon: CartIcon },
  { key: 'asian', Icon: StoreIcon },
  { key: 'processing', Icon: FactoryIcon },
] as const;

const STATS = [
  { Icon: StarIcon, key: 'stats.rating' },
  { Icon: PackageIcon, key: 'stats.range' },
  { Icon: TruckIcon, key: 'stats.supply' },
  { Icon: GlobeIcon, key: 'stats.global' },
];

export default function HomePage() {
  const { t } = useTranslation();
  const reviews = t('testimonials.reviews') as Array<{ name: string; text: string; rating: number }>;

  return (
    <>
      {/* ===== HERO ===== */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=1920&q=80"
            alt="Premium frozen food products in cold storage"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy/65" />
        </div>

        {/* Frost Particles */}
        <div className="frost-particles">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="frost-particle" />
          ))}
        </div>

        <div className="relative z-10 page-container text-center max-w-4xl mx-auto pt-20">
          <div className="animate-fade-in-up">
            <p className="section-label text-teal/90 mb-6">Desert Rose General Trading LLC</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-[1.1] tracking-tight mb-6">
              {t('hero.headline') as string}
            </h1>
            <p className="text-lg sm:text-xl text-white/70 font-body font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              {t('hero.subheadline') as string}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/products" className="btn-primary text-base px-9 py-3.5" id="hero-cta-products">
                {t('hero.cta1') as string}
              </Link>
              <Link href="/contact" className="btn-outline text-base px-9 py-3.5" id="hero-cta-contact">
                {t('hero.cta2') as string}
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-50 to-transparent z-10" />
      </section>

      {/* ===== STATS BAR ===== */}
      <section id="stats-bar" className="relative z-20 -mt-16">
        <div className="page-container">
          <div className="bg-white rounded-xl shadow-lg shadow-navy/5 border border-neutral-200/60 grid grid-cols-2 lg:grid-cols-4 divide-x divide-neutral-100">
            {STATS.map(({ Icon, key }) => (
              <div key={key} className="flex flex-col items-center justify-center py-6 px-4">
                <div className="w-11 h-11 rounded-lg bg-teal/10 flex items-center justify-center text-teal mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-heading font-semibold text-navy text-center">{t(key) as string}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT SNAPSHOT ===== */}
      <section id="about-snapshot" className="py-24 lg:py-32">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div>
              <p className="section-label mb-4">{t('about.label') as string}</p>
              <h2 className="section-heading mb-6">{t('about.headline') as string}</h2>
              <p className="text-neutral-600 text-base leading-relaxed mb-8">
                {t('about.body') as string}
              </p>
              <Link href="/about" className="btn-outline-dark group" id="about-cta">
                {t('about.cta') as string}
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80"
                  alt="Desert Rose warehouse and cold storage facility"
                  fill className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-teal/20 rounded-lg -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-teal/5 rounded-lg -z-10" />
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== PRODUCT CATEGORIES ===== */}
      <section id="product-categories" className="py-24 lg:py-32 bg-neutral-50">
        <div className="page-container">
          <div className="text-center mb-16">
            <p className="section-label mb-4">{t('categories.label') as string}</p>
            <h2 className="section-heading">{t('categories.headline') as string}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORY_DATA.map(({ key, href, Icon }) => {
              const cat = t(`categories.${key}`) as { name: string; desc: string };
              return (
                <Link
                  key={key} href={href} id={`category-card-${key}`}
                  className="product-card frost-card rounded-lg p-8 border border-neutral-200/80 group"
                >
                  <div className="w-14 h-14 rounded-xl bg-teal/10 flex items-center justify-center text-teal mb-5 group-hover:bg-teal/20 transition-colors">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-navy mb-2 group-hover:text-teal transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-neutral-500 mb-5 leading-relaxed">{cat.desc}</p>
                  <span className="text-sm font-heading font-semibold text-teal inline-flex items-center gap-1.5 group-hover:gap-3 transition-all">
                    {t('categories.viewProducts') as string}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section id="why-choose-us" className="py-24 lg:py-32">
        <div className="page-container">
          <div className="text-center mb-16">
            <p className="section-label mb-4">{t('whyUs.label') as string}</p>
            <h2 className="section-heading">{t('whyUs.headline') as string}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_US.map(({ key, Icon }) => {
              const item = t(`whyUs.${key}`) as { title: string; desc: string };
              return (
                <div key={key} className="text-center p-6">
                  <div className="w-14 h-14 rounded-xl bg-navy/5 flex items-center justify-center text-navy mx-auto mb-4">
                    <Icon />
                  </div>
                  <h3 className="text-base font-heading font-bold text-navy mb-2">{item.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== WHO WE SERVE ===== */}
      <section id="who-we-serve" className="py-24 lg:py-32 bg-neutral-50">
        <div className="page-container">
          <div className="text-center mb-16">
            <p className="section-label mb-4">{t('serve.label') as string}</p>
            <h2 className="section-heading">{t('serve.headline') as string}</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {SERVE_DATA.map(({ key, Icon }) => (
              <div
                key={key}
                className="frost-card rounded-lg p-6 text-center border border-neutral-200/80 hover:border-teal/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center text-teal mx-auto mb-3">
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-sm font-heading font-semibold text-navy leading-snug">
                  {t(`serve.${key}`) as string}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials" className="py-24 lg:py-32">
        <div className="page-container">
          <div className="text-center mb-16">
            <p className="section-label mb-4">{t('testimonials.label') as string}</p>
            <h2 className="section-heading">{t('testimonials.headline') as string}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.isArray(reviews) && reviews.map((review, i) => (
              <div
                key={i}
                className="bg-white rounded-lg p-8 border border-neutral-200/80 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-neutral-600 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy/8 flex items-center justify-center">
                    <span className="text-sm font-heading font-bold text-navy">{review.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-heading font-semibold text-navy">{review.name}</p>
                    <p className="text-xs text-neutral-400">Google Review</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT CTA BANNER ===== */}
      <section id="contact-cta-banner" className="bg-navy py-20">
        <div className="page-container text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-8">
            {t('ctaBanner.headline') as string}
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://wa.me/+97167448343" target="_blank" rel="noopener noreferrer"
              className="btn-primary text-base px-9 py-3.5" id="cta-whatsapp">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              </svg>
              {t('ctaBanner.whatsapp') as string}
            </a>
            <a href="tel:+97167448343" className="btn-outline text-base px-9 py-3.5" id="cta-call">
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              {t('ctaBanner.call') as string}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
