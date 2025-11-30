'use server';

import { db } from '@/lib/db/db';
import { pushSubscription } from '@schema';
import { eq } from 'drizzle-orm';

export async function unsubscribeUser(endpoint: string) {
  try {
    await db
      .delete(pushSubscription)
      .where(eq(pushSubscription.endpoint, endpoint));

    return { status: 'ok' };
  } catch (error) {
    console.error('Can not unsubscribe user', error);
    return { status: 'error' };
  }
}
