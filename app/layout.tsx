import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Rubik } from 'next/font/google';

import './globals.css';
import { Toaster } from '@/ui/primitives';
import { Header } from '@/features/user/ui/header/header';
import { UserPrefs } from '@/context/user-prefs';
import { PushNotificationManager } from '@/features/push-notifications/manager';
import { InstallPrompt } from '@/features/push-notifications/install-prompt';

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
      <body className={`${font.className} bg-primary-50 pb-10`}>
        <UserPrefs>
          <Header />
          <div className="mx-auto py-10 max-w-3xl">{children}</div>
          <Toaster />
        </UserPrefs>
        <PushNotificationManager />
        <InstallPrompt />
      </body>
    </html>
  );
}
