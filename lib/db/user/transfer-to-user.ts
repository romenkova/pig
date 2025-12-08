import 'server-only';

import { db } from '../db';
import { userPrefs } from '@schema';
import { eq } from 'drizzle-orm';
import { logger } from '@/lib/utils';

export async function transferPrefsToUser(
  prevUserId: string,
  newUserId: string
) {
  try {
    if (!prevUserId || !newUserId) return { status: 'error' };

    await db
      .update(userPrefs)
      .set({ userId: newUserId })
      .where(eq(userPrefs.userId, prevUserId));

    return { status: 'ok' };
  } catch (error) {
    logger.error('Can not transfer prefs', error);
    return { status: 'error' };
  }
}
