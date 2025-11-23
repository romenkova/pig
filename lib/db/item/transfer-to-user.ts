import 'server-only';

import { db } from '../db';
import { item } from '../schema';
import { eq } from 'drizzle-orm';

export async function transferItemsToUser(
  prevUserId: string,
  newUserId: string
) {
  await db
    .update(item)
    .set({ userId: newUserId })
    .where(eq(item.userId, prevUserId));

  return 'ok';
}
