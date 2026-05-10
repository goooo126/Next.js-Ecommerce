import React from 'react';

export default function Loading() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-white/50">
      <div className="relative flex items-center justify-center">
        
        {/* The Outer Spinning Ring (Deep Blue) */}
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-[#213a57]/20 border-t-[#213a57]"></div>
        
        {/* The Inner Bouncing Dot (Orange) */}
        <div className="absolute h-4 w-4 animate-bounce rounded-full bg-[#e88122]"></div>
        
      </div>
    </div>
  );
}