import { createAuthClient } from 'better-auth/react';
import { anonymousClient, emailOTPClient } from 'better-auth/client/plugins';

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
  const isAuthenticated = !!data?.user.id;

  if (isAuthenticated) {
    window.umami?.identify(data.user.id, { email: data.user.email });
  }

  return { isAuthenticated, ...data, ...rest };
}
