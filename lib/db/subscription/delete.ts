import 'server-only';

import { db } from '../db';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { subscription } from '@/schema';
import { UnauthorizedError } from '@/types/errors';

export async function deleteSubscription(id: number) {
  try {
    if (!id || !Number.isInteger(id)) return { status: 'error' };

    const userId = await getServerUID();
    await db
      .delete(subscription)
      .where(and(eq(subscription.id, id), eq(subscription.userId, userId)));

    return { status: 'ok' };
  } catch (error) {
    if (error instanceof UnauthorizedError) throw error;
    console.error('Can not delete subscription', error);
    return { status: 'error' };
  }
}
