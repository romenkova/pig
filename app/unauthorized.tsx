import { authClient } from '@/lib/auth/auth-client';
import { routes } from '@/lib/utils';
import { redirect } from 'next/navigation';

export default async function Unauthorized() {
  await authClient.signOut();
  redirect(routes.sign());
}
