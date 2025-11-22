import 'server-only';

import { db } from '../db';
import { item } from '../schema';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';

export async function getItem(id: number | null) {
  const userId = await getServerUID();
  if (!id) return null;

  const posts = await db
    .select()
    .from(item)
    .where(and(eq(item.userId, userId), eq(item.id, id)));

  return posts[0];
}
