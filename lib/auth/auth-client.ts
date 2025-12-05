import { createAuthClient } from 'better-auth/react';
import { anonymousClient, emailOTPClient } from 'better-auth/client/plugins';
import { useEffect } from 'react';

export const authClient = createAuthClient({
  plugins: [emailOTPClient(), anonymousClient()],
});

export const {
  signIn,
  signUp,
  useSession: useSessionBase,
  signOut,
} = authClient;

export function useSession() {
  const { data, ...rest } = useSessionBase();
  const user = data?.user;
  const isAuthenticated = !!user?.id;

  useEffect(() => {
    if (isAuthenticated) window.umami?.identify(user.id, { email: user.email });
  }, [user?.email, user?.id, isAuthenticated]);

  return { isAuthenticated, ...data, ...rest };
}
