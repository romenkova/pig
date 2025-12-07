import 'server-only';

import { headers } from 'next/headers';
import { auth } from './auth';
import { UnauthorizedError } from '@/types/errors';

export async function getServerUID() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new UnauthorizedError();
  }

  const userId = session.user.id;

  return userId;
}
