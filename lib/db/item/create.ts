import 'server-only';

import { db } from '../db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { item } from '@/schema';

export async function createItem(values: typeof item.$inferInsert) {
  const userId = await getServerUID();

  await db.insert(item).values({ ...values, userId });
  return 'ok';
}
