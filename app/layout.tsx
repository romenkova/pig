import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Rubik } from 'next/font/google';
import { Toaster } from '@/ui/primitives';
import { UserPrefs } from '@/context/user-prefs';
import Script from 'next/script';
import { AuthProvider } from '@/context/auth-context';
import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';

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
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <html lang="en">
      <body className={`${font.className} bg-primary-50 dark:bg-neutral-800`}>
        <AuthProvider
          isAuthenticated={!!session}
          isAnon={!!session?.user.isAnonymous}
          email={session?.user.email ?? ''}
        >
          {!!session ? <UserPrefs>{children}</UserPrefs> : children}
          <Toaster />
        </AuthProvider>
        <Script
          defer
          src="https://umami.shpsm.dev/script.js"
          data-website-id="e815ea13-c733-4cc8-ae45-775fccda2976"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
