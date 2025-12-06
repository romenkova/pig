'use client';
import { useSession } from '@/lib/auth/auth-client';
import React, { PropsWithChildren, useContext } from 'react';

interface ContextValue {
  isAuthenticated?: boolean;
  isAnon?: boolean;
}

const defaultValue: ContextValue | null = {
  isAuthenticated: false,
  isAnon: false,
};

const AuthContext = React.createContext(defaultValue);

export const AuthProvider: React.FC<PropsWithChildren & ContextValue> = ({
  children,
  isAuthenticated,
  isAnon,
}) => {
  const sessionData = useSession();

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: isAuthenticated || sessionData.isAuthenticated,
        isAnon: (isAnon || sessionData.user?.isAnonymous) ?? false,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
