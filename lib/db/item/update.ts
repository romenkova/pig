import 'server-only';

import { db } from '../db';
import { itemsTable } from '../schema';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';

export async function updateItem(
  id: number,
  values: typeof itemsTable.$inferInsert
) {
  const userId = await getServerUID();

  await db
    .update(itemsTable)
    .set(values)
    .where(and(eq(itemsTable.id, id), eq(itemsTable.userId, userId)));

  return 'ok';
}
