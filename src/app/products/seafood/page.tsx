'use client';

import ProductCategoryPage from '@/components/ProductCategoryPage';

const PRODUCT_IMAGES = [
  'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=600&q=80',
  'https://images.unsplash.com/photo-1565680018093-ebb6b9e3f5b3?w=600&q=80',
  'https://images.unsplash.com/photo-1510130113581-82aac4b95092?w=600&q=80',
  'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=600&q=80',
  'https://images.unsplash.com/photo-1553659971-f01207815844?w=600&q=80',
];

export default function SeafoodPage() {
  return (
    <ProductCategoryPage
      categoryKey="seafood"
      heroImage="https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=1920&q=80"
      productImages={PRODUCT_IMAGES}
    />
  );
}
