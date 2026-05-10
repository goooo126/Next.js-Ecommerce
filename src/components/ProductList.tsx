import Product from '@/types/Product';
import React from 'react';
import ProductCard from './ProductCard';

interface Props {
  filterValue: string;
}

export default async function ProductList({ filterValue }: Props) {
  const url =
    filterValue === 'all'
      ? 'https://dummyjson.com/products?limit=100'
      : `https://dummyjson.com/products/category/${filterValue}`;

  const res = await fetch(url);
  const data = await res.json();
  const products: Product[] = data.products;

  // 2. Safety check: Handle empty results
  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-xl">
          No products found in this category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map((item: Product) => (
        <ProductCard key={item.id} item={item} />
      ))}
    </div>
  );
}
