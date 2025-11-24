'use server';
import { headers } from 'next/headers';
import React, { PropsWithChildren } from 'react';
import { UserPrefsProvider } from './user-prefs-context';
import { getServerUID } from '@/lib/auth/get-server-uid';

async function getUserPrefs() {
  try {
    await getServerUID();
    const response = await fetch(`${process.env.BASE_URL}/api/user/prefs`, {
      next: { tags: ['user-prefs'] },
      credentials: 'include',
      headers: await headers(),
    });
    const prefs = await response.json();
    return prefs;
  } catch {
    return { currencyLabel: '$' };
  }
}

export const UserPrefs: React.FC<PropsWithChildren> = async ({ children }) => {
  const prefs = await getUserPrefs();

  return <UserPrefsProvider prefs={prefs}>{children}</UserPrefsProvider>;
};
