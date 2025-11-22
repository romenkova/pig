import 'server-only';

import { db } from '../db';
import { item } from '../schema';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';

export async function updateItem(id: number, values: typeof item.$inferInsert) {
  const userId = await getServerUID();

  await db
    .update(item)
    .set(values)
    .where(and(eq(item.id, id), eq(item.userId, userId)));

  return 'ok';
}
