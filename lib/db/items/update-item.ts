import 'server-only';

import { db } from '../db';
import { itemsTable } from '../schema';
import { eq } from 'drizzle-orm';

export async function updateItem(
  id: number,
  values: typeof itemsTable.$inferInsert
) {
  await db.update(itemsTable).set(values).where(eq(itemsTable.id, id));
  return 'ok';
}
