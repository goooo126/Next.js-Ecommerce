'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

interface CustomeLinkProps {
  href: string;
  name: string;
}

export default function CustomeLink({ href, name }: CustomeLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      className={`relative text-lg font-medium transition-colors duration-200 hover:text-[#e88122] ${
        isActive ? 'text-[#213a57]' : 'text-gray-500'
      }`}>
      {name}

      {/* Underline for Active State */}
      {isActive && (
        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#e88122] rounded-full" />
      )}
    </Link>
  );
}
