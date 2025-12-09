import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Rubik } from 'next/font/google';
import { Toaster } from '@/ui/primitives';
import { UserPrefs } from '@/context/user-prefs';
import Script from 'next/script';
import { AuthProvider } from '@/context/auth-context';
import { auth } from '@/lib/auth/auth';
import { cookies, headers } from 'next/headers';

import './globals.css';
import { DARK_MODE_COOKIE_NAME } from '@/features/user/views/ui/header/constants';
import { cn } from '@/lib/utils';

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
  const cookie = await cookies();
  const isDarkMode = cookie.get(DARK_MODE_COOKIE_NAME)?.value === 'true';

  return (
    <html lang="en">
      <body
        className={cn(
          `bg-primary-50 dark:bg-neutral-900`,
          font.className,
          isDarkMode && 'dark'
        )}
      >
        <AuthProvider
          isAuthenticated={!!session}
          isAnon={!!session?.user.isAnonymous}
          email={session?.user.email ?? ''}
        >
          {!!session ? <UserPrefs>{children}</UserPrefs> : children}
          <Toaster />
        </AuthProvider>
        <Script
          src="https://umami.shpsm.dev/script.js"
          data-website-id="e815ea13-c733-4cc8-ae45-775fccda2976"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
