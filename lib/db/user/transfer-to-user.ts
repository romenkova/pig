import 'server-only';

import { db } from '../db';
import { item, userPrefs } from '../schema';
import { eq } from 'drizzle-orm';

export async function transferPrefsToUser(
  prevUserId: string,
  newUserId: string
) {
  await db
    .update(userPrefs)
    .set({ userId: newUserId })
    .where(eq(item.userId, prevUserId));

  return 'ok';
}
