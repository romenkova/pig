import 'server-only';

import { db } from '../db';
import { itemsTable } from '../schema';
import { desc } from 'drizzle-orm';

export async function getItems() {
  const posts = await db
    .select()
    .from(itemsTable)
    .orderBy(desc(itemsTable.createdAt));

  return posts;
}
