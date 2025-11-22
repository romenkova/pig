import 'server-only';

import { db } from '../db';
import { itemsTable } from '../schema';
import { eq } from 'drizzle-orm';

export async function deleteItem(id: number) {
  await db.delete(itemsTable).where(eq(itemsTable.id, id));
  return 'ok';
}
