import 'server-only';

import { db } from '../db';
import { userPrefs } from '../schema';
import { eq } from 'drizzle-orm';

export async function getUserPrefs(userId: string) {
  try {
    const prefs = await db
      .select({
        currencyLabel: userPrefs.currencyLabel,
      })
      .from(userPrefs)
      .where(eq(userPrefs.userId, userId));

    return prefs[0];
  } catch {
    return null;
  }
}
