import 'server-only';

import { db } from '../db';
import { itemsTable } from '../schema';
import { getServerUID } from '@/lib/auth/get-server-uid';

export async function createItem(values: typeof itemsTable.$inferInsert) {
  const userId = await getServerUID();

  await db.insert(itemsTable).values({ ...values, userId });
  return 'ok';
}
