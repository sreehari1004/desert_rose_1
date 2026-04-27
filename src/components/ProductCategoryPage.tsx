'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from '@/hooks/useTranslation';

interface ProductCategoryPageProps {
  categoryKey: string;
  heroImage: string;
  productImages: string[];
}

export default function ProductCategoryPage({ categoryKey, heroImage, productImages }: ProductCategoryPageProps) {
  const { t } = useTranslation();
  const pp = (key: string) => t(`productsPage.${key}`) as string;
  const data = t(`productData.${categoryKey}`) as {
    title: string;
    desc: string;
    items: Array<{ name: string; desc: string }>;
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt={data.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy/70" />
        </div>
        <div className="relative z-10 text-center page-container">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-teal/80 hover:text-teal transition-colors mb-4 font-heading"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {pp('backToProducts')}
          </Link>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white tracking-tight">{data.title}</h1>
          <p className="text-lg text-white/60 mt-4 font-body max-w-2xl mx-auto">{data.desc}</p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-24 lg:py-32">
        <div className="page-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.items.map((item, i) => (
              <div
                key={i}
                className="product-card frost-card rounded-lg border border-neutral-200/80 overflow-hidden group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={productImages[i % productImages.length]}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-heading font-bold text-navy mb-2 group-hover:text-teal transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-5">{item.desc}</p>
                  <Link
                    href={`/contact?product=${encodeURIComponent(item.name)}`}
                    className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-teal hover:text-teal-dark transition-colors"
                  >
                    {pp('inquire')}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section className="bg-navy py-20">
        <div className="page-container text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
            {pp('ctaHeadline')}
          </h2>
          <p className="text-white/60 text-base mb-8 max-w-xl mx-auto">{pp('ctaBody')}</p>
          <Link href="/contact" className="btn-primary text-base px-9 py-3.5">
            {pp('ctaButton')}
          </Link>
        </div>
      </section>
    </>
  );
}
