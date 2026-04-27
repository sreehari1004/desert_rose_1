'use client';

import ProductCategoryPage from '@/components/ProductCategoryPage';

const PRODUCT_IMAGES = [
  'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=600&q=80',
  'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&q=80',
  'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&q=80',
];

export default function ChilledPage() {
  return (
    <ProductCategoryPage
      categoryKey="chilled"
      heroImage="https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=1920&q=80"
      productImages={PRODUCT_IMAGES}
    />
  );
}
