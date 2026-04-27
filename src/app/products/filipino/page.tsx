'use client';

import ProductCategoryPage from '@/components/ProductCategoryPage';

const PRODUCT_IMAGES = [
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80',
];

export default function FilipinoPage() {
  return (
    <ProductCategoryPage
      categoryKey="filipino"
      heroImage="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80"
      productImages={PRODUCT_IMAGES}
    />
  );
}
