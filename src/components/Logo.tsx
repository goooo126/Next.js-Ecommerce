import Image from 'next/image';
import React from 'react';

export default function Logo() {
  return (
    <Image
      src="/download-removebg-preview.png"
      alt="Logo"
      width={100}
      height={40}
    />
  );
}
