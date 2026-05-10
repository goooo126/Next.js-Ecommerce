import ProductList from '@/components/ProductList';
import { Suspense } from 'react';
import Loading from '../loading';
import Filter from '@/components/Filter';

export const metadata = {
  title: 'Products',
  description: 'a website for onling shoping',
};

interface Props {
  searchParams: Promise<{ category: string }>;
}

export const revalidate = 10; //? ISR: Incremental Side Rendering

export default async function Products({ searchParams }: Props) {
  const { category } = await searchParams;
  const filterValue = category ?? 'all';
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 border-l-4 border-[#e88122] pl-4">
          <h1 className="text-3xl font-bold text-[#213a57]">Our Products</h1>
          <p className="text-gray-500">Explore our high-quality collection</p>
        </div>

        {/* Product Grid */}
        <Suspense fallback={<Loading />}>
          <Filter />
          <ProductList filterValue={filterValue} />
        </Suspense>
      </div>
    </div>
  );
}
