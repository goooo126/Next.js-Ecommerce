'use client';
import { useAppDispatch } from '@/store';
import { addItem } from '@/store/cartSlice';
import Product from '@/types/Product';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import React from 'react';

interface Props {
  item: Product;
}

export default function ProductCard({ item }: Props) {
  const dispatch = useAppDispatch();
  const { data: session } = useSession();
  const router = useRouter();
  const [showWarning, setShowWarning] = useState<boolean>(false);

  const handleAddToCart = () => {
    if (!session) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 3000);
      return;
    }
    dispatch(addItem({
      id: item.id,
      name: item.title,
      image: item.thumbnail,
      price: item.price,
    }));
  };

  return (
    <div
      key={item.id}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col border border-gray-100">
      {/* Image Container */}
      <div className="relative h-64 w-full bg-gray-200 overflow-hidden">
        <Link href={`products/${item.id}`}>
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </Link>
        {item.discountPercentage > 0 && (
          <div className="absolute top-3 left-3 bg-[#e88122] text-white text-xs font-bold px-2 py-1 rounded">
            -{item.discountPercentage}%
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col grow">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {item.brand}
          </span>
          <div className="flex items-center bg-gray-100 px-2 py-0.5 rounded">
            <span className="text-xs font-bold text-[#e88122]">
              ★ {item.rating}
            </span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-[#213a57] mb-2 line-clamp-1">
          {item.title}
        </h3>

        <p className="text-sm text-gray-500 line-clamp-2 mb-4 grow">
          {item.description}
        </p>

        {/* ✅ Warning message */}
        {showWarning && (
          <div className="flex items-center justify-between bg-red-50 border border-red-200 text-red-600 text-xs px-3 py-2 rounded-xl mb-2">
            <span>⚠️ You need to login first!</span>
            <button
              onClick={() => router.push('/login')}
              className="underline font-bold hover:text-red-800 transition-colors"
            >
              Login now
            </button>
          </div>
        )}

        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-2xl font-bold text-[#213a57]">
              ${item.price}
            </span>
          </div>

          {/* ✅ Updated button using handleAddToCart */}
          <button
            onClick={handleAddToCart}
            className="bg-[#213a57] hover:bg-[#e88122] text-white p-2 rounded-lg transition-colors duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}