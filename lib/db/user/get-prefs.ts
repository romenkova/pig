import 'server-only';

import { db } from '../db';
import { userPrefs } from '@schema';
import { eq } from 'drizzle-orm';
import { logger } from '@/lib/utils';

export async function getUserPrefs(userId: string) {
  try {
    if (!userId) return { status: 'error', data: null };

    const prefs = await db
      .select()
      .from(userPrefs)
      .where(eq(userPrefs.userId, userId));

    return { status: 'ok', data: prefs[0] ?? null };
  } catch (error) {
    logger.error('Can not get prefs', error);
    return { status: 'error', data: null };
  }
}
