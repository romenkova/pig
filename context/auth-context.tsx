'use client';
import { useSession } from '@/lib/auth/auth-client';
import React, { PropsWithChildren, useContext } from 'react';

interface ContextValue {
  isAuthenticated: boolean | null;
}

const defaultValue: ContextValue | null = {
  isAuthenticated: false,
};

const AuthContext = React.createContext(defaultValue);

export const AuthProvider: React.FC<PropsWithChildren & ContextValue> = ({
  children,
  isAuthenticated,
}) => {
  const sessionData = useSession();

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: isAuthenticated || sessionData.isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
