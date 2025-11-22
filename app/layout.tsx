import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Rubik } from 'next/font/google';

import './globals.css';
import { Toaster } from '@/ui';
// import { Signup } from '@/features/signup-test';

const font = Rubik({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600'],
});
export const metadata: Metadata = {
  title: 'Budget',
  description: 'Simple budget app',
};

type TProps = Readonly<{ children: ReactNode }>;

export default function RootLayout({ children }: TProps) {
  return (
    <html lang="en">
      <body className={`${font.className} bg-primary-50`}>
        {/* <Signup /> */}
        <div className="mx-auto py-4 max-w-3xl">{children}</div>
        <Toaster />
      </body>
    </html>
  );
}
