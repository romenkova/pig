import { headers } from 'next/headers';
import { auth } from './auth';

export async function getServerUID() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error('Unauthorized');
  }

  const userId = session.user.id;

  return userId;
}
