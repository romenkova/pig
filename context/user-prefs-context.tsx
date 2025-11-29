'use client';
import React, { PropsWithChildren, useContext, useState } from 'react';

interface ContextValue {
  currencyLabel: string | null;
  refetch: () => Promise<void>;
}

const defaultValue: ContextValue | null = {
  currencyLabel: '$',
  refetch: async () => undefined,
};

const UserPrefsContext = React.createContext(defaultValue);

export const getUserPrefsQueryClient = async () => {
  const res = await fetch(`/api/user/prefs`);
  if (!res.ok) throw new Error('Failed to load prefs');
  return res.json();
};

export const UserPrefsProvider: React.FC<
  PropsWithChildren & { prefs: ContextValue }
> = ({ children, prefs }) => {
  const [value, setValue] = useState(prefs);

  const refetch = async () => {
    const prefs = await getUserPrefsQueryClient();
    if (prefs.status === 'ok') setValue(prefs.data);
  };

  return (
    <UserPrefsContext.Provider value={{ ...value, refetch }}>
      {children}
    </UserPrefsContext.Provider>
  );
};

export const usePrefs = () => {
  return useContext(UserPrefsContext);
};
