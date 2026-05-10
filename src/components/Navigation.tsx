'use client';
import { signOut, useSession } from 'next-auth/react';
import CustomeLink from './CustomeLink';
import Link from 'next/link';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Cart', href: '/cart' },
];

export default function Navigation() {
  const { data: session, status } = useSession();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand / Logo Section */}
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-[#213a57]">Online</span>
            <span className="text-[#e88122]">Shop</span>
          </h1>
        </div>

        {/* Navigation Links */}
        <ul className="flex items-center gap-8">
          {navItems.map(({ name, href }) => {
            return (
              <li key={href}>
                <CustomeLink href={href} name={name} />
              </li>
            );
          })}
        </ul>

        {status === 'loading' ? (
          <span>Loading...</span>
        ) : session ? (
          <div className="flex items-center gap-3">
            <span className="text-sm">Hi, {session.user.name}</span>
            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="bg-[#e88122] hover:bg-orange-600 px-3 py-1 rounded-lg text-sm transition-colors duration-300"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Link
              href="/login"
              className="hover:text-[#e88122] transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-[#e88122] hover:bg-orange-600 px-3 py-1 rounded-lg text-sm transition-colors duration-300"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
