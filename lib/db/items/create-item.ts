import 'server-only';

import { db } from '../db';
import { itemsTable } from '../schema';

export async function createItem(values: typeof itemsTable.$inferInsert) {
  await db.insert(itemsTable).values(values);
  return 'ok';
}
