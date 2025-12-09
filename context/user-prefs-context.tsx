'use client';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import React, { PropsWithChildren, useContext, useState } from 'react';

interface ContextValue {
  currencyLabel: string | null;
  refetch: () => Promise<void>;
}

const defaultValue: ContextValue = {
  currencyLabel: '$',
  refetch: async () => undefined,
};

const UserPrefsContext = React.createContext(defaultValue);

export const getUserPrefsQueryClient = async () => {
  const res = await fetch(`/api/user/prefs`);
  return res.json();
};

export const UserPrefsProvider: React.FC<
  PropsWithChildren & { prefs: Omit<ContextValue, 'refetch'> }
> = ({ children, prefs }) => {
  const [value, setValue] = useState(prefs);

  const refetch = async () => {
    try {
      const prefs = await getUserPrefsQueryClient();
      if (prefs.status === 'ok') setValue(prefs.data);
    } catch (error) {
      if (isRedirectError(error)) throw error;
    }
  };

  return (
    <UserPrefsContext.Provider value={{ ...value, refetch }}>
      {children}
    </UserPrefsContext.Provider>
  );
};

export const usePrefs = () => {
  const context = useContext(UserPrefsContext);

  return context;
};
