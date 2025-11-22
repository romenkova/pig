import 'server-only';

import { db } from '../db';
import { itemsTable } from '../schema';
import { and, desc, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';

interface IFilters {
  month?: string;
}

export async function getItems({ month }: IFilters) {
  const userId = await getServerUID();
  const filters = [eq(itemsTable.userId, userId)];

  if (month) filters.push(eq(itemsTable.month, month));

  const posts = await db
    .select()
    .from(itemsTable)
    .where(and(...filters))
    .orderBy(desc(itemsTable.createdAt));

  return posts;
}
