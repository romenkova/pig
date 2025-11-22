import 'server-only';

import { db } from '../db';
import { itemsTable } from '../schema';
import { eq } from 'drizzle-orm';

export async function getItem(id: number | null) {
  if (!id) return null;

  const posts = await db.select().from(itemsTable).where(eq(itemsTable.id, id));

  return posts[0];
}
