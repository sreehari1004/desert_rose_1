'use client';

import Image from 'next/image';
import { useTranslation } from '@/hooks/useTranslation';
import { TrophyIcon, ShieldIcon, HandshakeIcon } from '@/components/Icons';
import React from 'react';

const VALUES = [
  { key: 'quality', Icon: TrophyIcon },
  { key: 'reliability', Icon: ShieldIcon },
  { key: 'partnership', Icon: HandshakeIcon },
] as const;

export default function AboutPage() {
  const { t } = useTranslation();
  const ap = (key: string) => t(`aboutPage.${key}`) as string;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=1920&q=80"
            alt="Cold storage warehouse facility"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy/70" />
        </div>
        <div className="relative z-10 text-center page-container">
          <p className="section-label text-teal/90 mb-4">Desert Rose General Trading</p>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white tracking-tight">{ap('heroHeadline')}</h1>
          <p className="text-lg text-white/60 mt-4 font-body">{ap('heroSub')}</p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 lg:py-32">
        <div className="page-container max-w-4xl mx-auto">
          <p className="section-label mb-4">{ap('storyLabel')}</p>
          <h2 className="section-heading mb-10">{ap('storyHeadline')}</h2>
          <div className="space-y-6 text-neutral-600 text-base leading-relaxed">
            <p>{ap('storyP1')}</p>
            <p>{ap('storyP2')}</p>
            <p>{ap('storyP3')}</p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Values */}
      <section className="py-24 lg:py-32 bg-neutral-50">
        <div className="page-container">
          <div className="text-center mb-16">
            <p className="section-label mb-4">{ap('valuesLabel')}</p>
            <h2 className="section-heading">{ap('valuesHeadline')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map(({ key, Icon }) => {
              const val = t(`aboutPage.${key}`) as { title: string; desc: string };
              return (
                <div key={key} className="frost-card rounded-lg p-8 border border-neutral-200/80 text-center">
                  <div className="w-16 h-16 rounded-xl bg-teal/10 flex items-center justify-center text-teal mx-auto mb-5">
                    <Icon />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-navy mb-3">{val.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 lg:py-32">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">{ap('teamLabel')}</p>
              <h2 className="section-heading mb-6">{ap('teamHeadline')}</h2>
              <p className="text-neutral-600 text-base leading-relaxed">{ap('teamDesc')}</p>
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="Professional management team"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Location */}
      <section className="py-24 lg:py-32 bg-neutral-50">
        <div className="page-container">
          <div className="text-center mb-12">
            <p className="section-label mb-4">{ap('locationLabel')}</p>
            <h2 className="section-heading">{ap('locationHeadline')}</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="bg-white rounded-lg p-8 border border-neutral-200/80">
              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-4">
                  <svg className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <div>
                    <p className="font-heading font-semibold text-navy mb-1">Address</p>
                    <p className="text-neutral-500">{ap('address')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <svg className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  <div>
                    <p className="font-heading font-semibold text-navy mb-1">Phone</p>
                    <a href="tel:+97167448343" className="text-neutral-500 hover:text-teal transition-colors">{ap('phone')}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <svg className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-heading font-semibold text-navy mb-1">Working Hours</p>
                    <p className="text-neutral-500">{ap('hours')}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden h-[300px] lg:h-auto">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.7!2d55.5!3d25.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sChina+Mall+Al+Jerf+Ajman!5e0!3m2!1sen!2sae!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '300px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Desert Rose Trading Location"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
