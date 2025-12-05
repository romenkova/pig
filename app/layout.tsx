import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Rubik } from 'next/font/google';
import { Toaster } from '@/ui/primitives';
import { UserPrefs } from '@/context/user-prefs';
import Script from 'next/script';

import './globals.css';

const font = Rubik({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600'],
});
export const metadata: Metadata = {
  title: 'Pig',
  description: 'Simple budget app',
};

type TProps = Readonly<{ children: ReactNode }>;

export default async function RootLayout({ children }: TProps) {
  return (
    <html lang="en">
      <Script
        defer
        src="https://umami.shpsm.dev/script.js"
        data-website-id="e815ea13-c733-4cc8-ae45-775fccda2976"
      />
      <body className={`${font.className} bg-primary-50`}>
        <UserPrefs>
          {children}
          <Toaster />
        </UserPrefs>
      </body>
    </html>
  );
}
