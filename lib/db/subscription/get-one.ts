import 'server-only';

import { db } from '../db';
import { subscription } from '@schema';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { UnauthorizedError } from '@/types/errors';

export async function getSubscription(id: number | null) {
  try {
    const userId = await getServerUID();
    if (!id) return { status: 'error', data: null };

    const subscriptions = await db
      .select()
      .from(subscription)
      .where(and(eq(subscription.userId, userId), eq(subscription.id, id)));

    return { status: 'ok', data: subscriptions[0] };
  } catch (error) {
    if (error instanceof UnauthorizedError) throw error;
    console.error('Can not get subscription', error);
    return { status: 'error', data: null };
  }
}
