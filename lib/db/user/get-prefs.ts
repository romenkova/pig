import 'server-only';

import { db } from '../db';
import { userPrefs } from '@schema';
import { eq } from 'drizzle-orm';

export async function getUserPrefs(userId: string) {
  try {
    const prefs = await db
      .select()
      .from(userPrefs)
      .where(eq(userPrefs.userId, userId));

    return { status: 'ok', data: prefs[0] };
  } catch (error) {
    console.error('Can not get prefs', error);
    return { status: 'error', data: null };
  }
}
