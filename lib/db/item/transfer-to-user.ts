import 'server-only';

import { db } from '../db';
import { item } from '@schema';
import { eq } from 'drizzle-orm';
import { logger } from '@/lib/utils';

export async function transferItemsToUser(
  prevUserId: string,
  newUserId: string
) {
  try {
    if (!prevUserId || !newUserId) return { status: 'error' };

    await db
      .update(item)
      .set({ userId: newUserId })
      .where(eq(item.userId, prevUserId));

    return { status: 'ok' };
  } catch (error) {
    logger.error('Can not transfer items', error);
    return { status: 'error' };
  }
}
