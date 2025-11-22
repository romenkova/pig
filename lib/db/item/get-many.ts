import 'server-only';

import { db } from '../db';
import { itemsTable } from '../schema';
import { and, desc, eq } from 'drizzle-orm';

interface IFilters {
  month?: string;
}

export async function getItems({ month }: IFilters) {
  const filters = [];

  if (month) filters.push(eq(itemsTable.month, month));
  // other filters

  const posts = await db
    .select()
    .from(itemsTable)
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(desc(itemsTable.createdAt));

  return posts;
}
