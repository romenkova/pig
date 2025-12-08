'use client';
import { useSession } from '@/lib/auth/auth-client';
import React, { PropsWithChildren, useContext } from 'react';

interface ContextValue {
  isAuthenticated?: boolean;
  isAnon?: boolean;
  email: string;
}

const defaultValue: ContextValue = {
  isAuthenticated: false,
  isAnon: false,
  email: '',
};

const AuthContext = React.createContext(defaultValue);

export const AuthProvider: React.FC<PropsWithChildren & ContextValue> = ({
  children,
  isAuthenticated,
  isAnon,
  email,
}) => {
  const sessionData = useSession();

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: isAuthenticated || sessionData.isAuthenticated,
        isAnon: (isAnon || sessionData.user?.isAnonymous) ?? false,
        email: (email || sessionData.user?.email) ?? '',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  return context;
};
