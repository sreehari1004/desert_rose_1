'use client';

import ProductCategoryPage from '@/components/ProductCategoryPage';

const PRODUCT_IMAGES = [
  'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=600&q=80',
  'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=600&q=80',
  'https://images.unsplash.com/photo-1501200291289-c5a76c232e5f?w=600&q=80',
  'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=600&q=80',
  'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=600&q=80',
  'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=600&q=80',
];

export default function PoultryPage() {
  return (
    <ProductCategoryPage
      categoryKey="poultry"
      heroImage="https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=1920&q=80"
      productImages={PRODUCT_IMAGES}
    />
  );
}
