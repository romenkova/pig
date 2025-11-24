import 'server-only';

import { db } from '../db';
import { userPrefs } from '../schema';
import { eq } from 'drizzle-orm';

export async function transferPrefsToUser(
  prevUserId: string,
  newUserId: string
) {
  await db
    .update(userPrefs)
    .set({ userId: newUserId })
    .where(eq(userPrefs.userId, prevUserId));

  return 'ok';
}
