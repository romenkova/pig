import 'server-only';

import { db } from '../db';
import { and, desc, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { item } from '@/schema';

interface IFilters {
  month?: string;
}

export async function getItems({ month }: IFilters) {
  if (!month || typeof month !== 'string') return [];

  const userId = await getServerUID();
  const filters = [eq(item.userId, userId)];

  if (month) filters.push(eq(item.month, month));

  const posts = await db
    .select()
    .from(item)
    .where(and(...filters))
    .orderBy(desc(item.createdAt));

  return posts;
}
