import { createAuthClient } from 'better-auth/react';
import { anonymousClient, emailOTPClient } from 'better-auth/client/plugins';

export const authClient = createAuthClient({
  plugins: [emailOTPClient(), anonymousClient()],
});

const session = await authClient.getSession();
const isAuthenticated = session.data?.session.id;

if (!isAuthenticated) {
  await authClient.signIn.anonymous();
}

export const { signIn, signUp, useSession, signOut } = authClient;
