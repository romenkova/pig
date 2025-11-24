'use client';
import React, { PropsWithChildren, useContext, useState } from 'react';

interface ContextValue {
  currencyLabel: string | null;
}

const defaultValue: ContextValue | null = {
  currencyLabel: '',
};

const UserPrefsContext = React.createContext(defaultValue);

export const UserPrefsProvider: React.FC<
  PropsWithChildren & { prefs: ContextValue }
> = ({ children, prefs }) => {
  const [value] = useState(prefs);

  return (
    <UserPrefsContext.Provider value={value}>
      {children}
    </UserPrefsContext.Provider>
  );
};

export const usePrefs = () => {
  return useContext(UserPrefsContext);
};
