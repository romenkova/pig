import 'server-only';

import { db } from '../db';
import { item } from '../schema';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';

export async function deleteItem(id: number) {
  const userId = await getServerUID();

  await db.delete(item).where(and(eq(item.id, id), eq(item.userId, userId)));
  return 'ok';
}
