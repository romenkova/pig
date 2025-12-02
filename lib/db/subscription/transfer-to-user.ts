import 'server-only';

import { db } from '../db';
import { subscription } from '@schema';
import { eq } from 'drizzle-orm';

export async function transferSubscriptionsToUser(
  prevUserId: string,
  newUserId: string
) {
  try {
    if (!prevUserId || !newUserId) return { status: 'error' };

    await db

      .update(subscription)
      .set({ userId: newUserId })

      .where(eq(subscription.userId, prevUserId));

    return { status: 'ok' };
  } catch (error) {
    console.error('Can not transfer subscriptions', error);
    return { status: 'error' };
  }
}
