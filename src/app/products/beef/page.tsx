'use client';

import ProductCategoryPage from '@/components/ProductCategoryPage';

const PRODUCT_IMAGES = [
  'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=600&q=80',
  'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=600&q=80',
  'https://images.unsplash.com/photo-1551028150-64b9f398f678?w=600&q=80',
  'https://images.unsplash.com/photo-1588347818481-094018d04e36?w=600&q=80',
];

export default function BeefPage() {
  return (
    <ProductCategoryPage
      categoryKey="beef"
      heroImage="https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=1920&q=80"
      productImages={PRODUCT_IMAGES}
    />
  );
}
