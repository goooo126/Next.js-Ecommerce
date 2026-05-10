'use client'
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import React from 'react';

const categories = [
  'all',
  'beauty',
  'fragrances',
  'furniture',
  'groceries',
  'home-decoration',
  'kitchen-accessories',
  'laptops',
  'mens-shirts',
  'mens-shoes',
  'mens-watches',
  'mobile-accessories',
  'motorcycle',
  'skin-care',
  'smartphones',
  'sports-accessories',
  'sunglasses',
  'tablets',
  'tops',
  'vehicle',
  'womens-bags',
  'womens-dresses',
  'womens-jewellery',
  'womens-shoes',
  'womens-watches',
];

export default function Filter() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get('category') ?? 'all';
  return (
    <div className="flex flex-wrap gap-2 mb-12">
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <Link
            key={cat}
            href={cat === 'all' ? '/products' : `?category=${cat}`}
            scroll={false}
            className={`
              px-4 py-2 rounded-md text-sm font-medium capitalize transition-all
              border shadow-sm
              ${
                isActive
                  ? 'bg-[#213a57] text-white border-[#213a57]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#e88122] hover:text-[#e88122]'
              }
            `}>
            {cat.replace(/-/g, ' ')}
          </Link>
        );
      })}
    </div>
  );
}
