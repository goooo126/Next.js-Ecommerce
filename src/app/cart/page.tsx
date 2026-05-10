'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ProductCart } from '@/types/cart';
import { useAppDispatch, useAppSelector } from '@/store';
import { CartItem } from '@/types/cartTypes';
import { increaseItem, removeItem } from '@/store/cartSlice';

// export const metadata = {
//   title: 'Shopping Cart | Online Shop',
//   description: 'Review your items and proceed to checkout',
// };

// export const revalidate = 0;

export default function Cart() {
  const dispatch = useAppDispatch();
  const { items, totalQuantity, totalPrice } = useAppSelector(
    (state) => state.cart,
  );
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 border-l-4 border-[#e88122] pl-4">
          <h1 className="text-3xl font-bold text-[#213a57]">Shopping Cart</h1>
          <p className="text-gray-500 font-medium">
            You have {totalQuantity} items in your bag
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* --- Left: Product List --- */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item: CartItem) => (
              <div
                key={item.id}
                className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6 transition-all hover:shadow-md">
                {/* Image Container */}
                <div className="relative w-32 h-32 shrink-0 bg-gray-50 rounded-xl overflow-hidden border">
                  <Image
                    src={item.image!}
                    alt={item.name}
                    fill
                    sizes="128px"
                    className="object-contain p-2"
                  />
                </div>

                {/* Product Details */}
                <div className="grow text-center sm:text-left">
                  <h2 className="text-xl font-bold text-gray-800 tracking-tight">
                    {item.name}
                  </h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Unit Price: ${item.price}
                  </p>

                  <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">
                    <div className="flex items-center border rounded-lg overflow-hidden">
                      <button
                        onClick={() => dispatch(removeItem(item.id))}
                        className="px-3 py-1 bg-gray-50 hover:bg-gray-100 border-r">
                        -
                      </button>
                      <span className="px-4 py-1 font-semibold text-[#213a57]">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => dispatch(increaseItem(item.id))}
                        className="px-3 py-1 bg-gray-50 hover:bg-gray-100 border-l">
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Total Price for this item */}
                <div className="text-center sm:text-right min-w-25">
                  <p className="text-xl font-black text-[#213a57]">
                    ${(item.quantity * item.price).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* --- Right: Order Summary --- */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 tracking-tight">
                Order Summary
              </h2>

              <div className="space-y-4 text-gray-600">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-500">Subtotal</span>
                  <span className="font-bold text-gray-900">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-4 border-b">
                  <span className="font-medium text-gray-500">Shipping</span>
                  <span className="text-sm font-black text-green-600 uppercase">
                    Free
                  </span>
                </div>
              </div>

              {/* Checkout Buttons */}
              <div className="mt-10 space-y-3">
                <button className="w-full bg-[#213a57] hover:bg-[#1a2e45] text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-[0.98]">
                  Checkout Now
                </button>

                <button className="w-full bg-[#e88122]/10 text-[#e88122] hover:bg-[#e88122]/20 font-bold py-4 rounded-xl transition-all border border-[#e88122]/20">
                  Apply Coupon Code
                </button>
              </div>

              <Link
                href="/products"
                className="block text-center text-sm font-semibold text-gray-400 mt-6 hover:text-[#213a57] transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
