import 'server-only';

import { db } from '../db';
import { userPrefs } from '@schema';
import { eq } from 'drizzle-orm';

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
    console.error('Can not transfer prefs', error);
    return { status: 'error' };
  }
}
