import Navigation from '@/components/Navigation';
import CartProviders from '@/Providers/CartProvider';
import './globals.css';
import { Josefin_Sans } from 'next/font/google';

const josefin_sans = Josefin_Sans({ subsets: ['latin'] });

export const metadata = {
  title: 'Online Shop',
  description: 'a website for onling shoping',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={josefin_sans.className}>
        <CartProviders>
          <header>
            <nav>
              <Navigation />
            </nav>
          </header>
          <main>{children}</main>
        </CartProviders>
      </body>
    </html>
  );
}
