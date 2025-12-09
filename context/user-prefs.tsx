import React, { PropsWithChildren } from 'react';
import { UserPrefsProvider } from './user-prefs-context';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { getUserPrefs } from '@/lib/db/user/get-prefs';

const defaultPrefs = { currencyLabel: '$' };

export const UserPrefs: React.FC<PropsWithChildren> = async ({ children }) => {
  let prefs = defaultPrefs;

  const id = await getServerUID();
  const result = await getUserPrefs(id);
  prefs = result.data ?? defaultPrefs;

  return (
    <UserPrefsProvider prefs={prefs ?? defaultPrefs}>
      {children}
    </UserPrefsProvider>
  );
};
