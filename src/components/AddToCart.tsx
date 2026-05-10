'use client';

import { useAppDispatch } from '@/store';
import { addItem } from '@/store/cartSlice';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface Props {
  item: {
    id: string | number;
    name: string;
    price: number;
    image: string;
    quantity?: number;
  };
}

export default function AddToCart({ item }: Props) {
  const dispatch = useAppDispatch();
  const { data: session } = useSession();
  const router = useRouter();
  const [showWarning, setShowWarning] = useState<boolean>(false);

  const handleAddToCart = () => {
    if (!session) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 3000); // hide after 3 seconds
      return;
    }
    dispatch(addItem(item));
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      {/* ✅ Warning message */}
      {showWarning && (
        <div className="flex items-center justify-between bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2 rounded-xl">
          <span>⚠️ You need to login first!</span>
          <button
            onClick={() => router.push('/login')}
            className="underline font-bold hover:text-red-800 transition-colors"
          >
            Login now
          </button>
        </div>
      )}

      <button
        onClick={handleAddToCart}
        className="w-full bg-[#213a57] hover:bg-[#e88122] text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-[0.98]"
      >
        Add to Cart
      </button>
    </div>
  );
}