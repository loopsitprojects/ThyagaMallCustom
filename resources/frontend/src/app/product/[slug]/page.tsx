import React from 'react';
import ProductClient from './ProductClient';
import productSlugs from '@/data/product-slugs.json';

export function generateStaticParams() {
  const uniqueSlugs = Array.from(new Set([...productSlugs, '__fallback__']));

  return uniqueSlugs.map((slug: string) => ({
    slug,
  }));
}

export default function ProductDetailPage() {
  return <ProductClient />;
}
