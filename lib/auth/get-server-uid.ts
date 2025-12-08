import 'server-only';

import { headers } from 'next/headers';
import { auth } from './auth';
import { redirect } from 'next/navigation';

export async function getServerUID() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect('/sign'); // TODO: bad idea, wants always to make throw check

  const userId = session.user.id;

  return userId;
}
