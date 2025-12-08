'use client';

import { authClient } from '@/lib/auth/auth-client';
import { routes } from '@/lib/utils';
import { redirect } from 'next/navigation';

export default function Unauthorized() {
  authClient.signOut();
  redirect(routes.sign());
}
