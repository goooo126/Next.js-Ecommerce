'use client';
import Link from 'next/link';

export default function ShopNowBtn() {
  return (
    <button className="bg-[#e88122] hover:bg-[#213a57] text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 shadow-lg">
      <Link href="/products">Shop Now</Link>
    </button>
  );
}
