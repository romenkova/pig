'use server';

import { db } from '@/lib/db/db';
import { pushSubscription } from '@schema';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { UnauthorizedError } from '@/types/errors';
import { SubscriptionInput } from '../types';
import { unauthorized } from 'next/navigation';

export async function subscribeUser(sub: SubscriptionInput) {
  try {
    const userId = await getServerUID();

    await db
      .insert(pushSubscription)
      .values({
        userId,
        endpoint: sub.endpoint,
        p256dh: sub.keys.p256dh,
        auth: sub.keys.auth,
      })
      .onConflictDoUpdate({
        target: pushSubscription.endpoint,
        set: {
          userId,
          p256dh: sub.keys.p256dh,
          auth: sub.keys.auth,
        },
      });

    return { status: 'ok' };
  } catch (error) {
    if (error instanceof UnauthorizedError) unauthorized();

    console.error('Can not subscribe user', error);
    return { status: 'error' };
  }
}
