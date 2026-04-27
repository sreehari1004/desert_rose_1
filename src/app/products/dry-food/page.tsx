'use client';

import ProductCategoryPage from '@/components/ProductCategoryPage';

const PRODUCT_IMAGES = [
  'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80',
  'https://images.unsplash.com/photo-1556040220-4096d522378d?w=600&q=80',
  'https://images.unsplash.com/photo-1612257416648-ee7a6c5b16eb?w=600&q=80',
  'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=600&q=80',
  'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&q=80',
];

export default function DryFoodPage() {
  return (
    <ProductCategoryPage
      categoryKey="dryFood"
      heroImage="https://images.unsplash.com/photo-1586201375761-83865001e31c?w=1920&q=80"
      productImages={PRODUCT_IMAGES}
    />
  );
}
