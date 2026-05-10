import Product from '@/types/Product';
import React from 'react';
import Image from 'next/image';
import AddToCart from '@/components/AddToCart';

interface Props {
  params: Promise<{ productid: string }>;
}

export const generateMetadata = async ({ params }: Props) => {
  const { productid } = await params;
  const res = await fetch(`https://dummyjson.com/products/${productid}`);
  const product: Product = await res.json();

  return {
    title: product.title,
    description: product.description,
  };
};

export const revalidate = 0;

export default async function ProductDetails({ params }: Props) {
  const { productid } = await params;

  // Note: dummyjson returns a single object for this endpoint, not an array
  const res = await fetch(`https://dummyjson.com/products/${productid}`);
  const product: Product = await res.json();

  const discountedPrice = (
    product.price *
    (1 - product.discountPercentage / 100)
  ).toFixed(2);

  return (
    <main className="max-w-7xl mx-auto p-4 lg:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* --- Left: Image Gallery --- */}
        <section className="space-y-4">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              priority // Good practice for the main product image
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-contain p-4"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.slice(0, 4).map((img, idx) => (
              <div
                key={idx}
                className="relative aspect-square rounded-md overflow-hidden border hover:border-blue-500 cursor-pointer">
                <Image
                  src={img}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* --- Right: Product Info --- */}
        <section className="flex flex-col">
          <div className="border-b pb-6">
            <span className="text-sm font-medium text-[#e88122] uppercase tracking-wider">
              {product.brand}
            </span>
            <h1 className="text-4xl font-bold text-gray-900 mt-2">
              {product.title}
            </h1>
            <p className="text-gray-500 mt-4 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Pricing Section */}
          <div className="py-6">
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-gray-900">
                ${discountedPrice}
              </span>
              {product.discountPercentage > 0 && (
                <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-bold">
                  -{product.discountPercentage}%
                </span>
              )}
            </div>
            <span className="text-gray-400 line-through text-lg">
              ${product.price}
            </span>
          </div>

          {/* Stock & Availability */}
          <div className="flex flex-wrap gap-3 mb-8">
            <div
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                product.availabilityStatus === 'In Stock'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-orange-100 text-orange-700'
              }`}>
              {product.availabilityStatus} ({product.stock} left)
            </div>
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm italic">
                #{tag}
              </span>
            ))}
          </div>

          <AddToCart
            item={{
              id: product.id,
              name: product.title,
              image: product.thumbnail,
              price: product.price,
            }}
          />

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-4 mt-8 text-sm border-t pt-8">
            <div>
              <p className="text-gray-500">SKU</p>
              <p className="font-medium">{product.sku}</p>
            </div>
            <div>
              <p className="text-gray-500">Shipping</p>
              <p className="font-medium">{product.shippingInformation}</p>
            </div>
            <div>
              <p className="text-gray-500">Warranty</p>
              <p className="font-medium">{product.warrantyInformation}</p>
            </div>
            <div>
              <p className="text-gray-500">Dimensions (W×H×D)</p>
              <p className="font-medium">
                {product.dimensions.width} x {product.dimensions.height} x{' '}
                {product.dimensions.depth} cm
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* --- Reviews Section --- */}
      <section className="mt-16 border-t pt-12">
        <h2 className="text-2xl font-bold mb-8">
          Customer Reviews ({product.reviews.length})
        </h2>
        <div className="space-y-6">
          {product.reviews.map((review, idx) => (
            <div key={idx} className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold">{review.reviewerName}</span>
                <span className="text-yellow-500">
                  {'★'.repeat(review.rating)}
                </span>
              </div>
              <p className="text-gray-600 italic">"{review.comment}"</p>
              <p className="text-xs text-gray-400 mt-2">
                {new Date(review.date).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
