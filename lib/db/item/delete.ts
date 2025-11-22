import 'server-only';

import { db } from '../db';
import { itemsTable } from '../schema';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';

export async function deleteItem(id: number) {
  const userId = await getServerUID();

  await db
    .delete(itemsTable)
    .where(and(eq(itemsTable.id, id), eq(itemsTable.userId, userId)));
  return 'ok';
}
