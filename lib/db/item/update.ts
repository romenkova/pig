import 'server-only';

import { db } from '../db';
import { item } from '@schema';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { createUpdateSchema } from 'drizzle-zod';
import z from 'zod';

export const updateUserPrefsSchema = createUpdateSchema(item).omit({
  userId: true,
  createdAt: true,
});

export type CreatePrefsInput = z.infer<typeof updateUserPrefsSchema>;

export async function updateItem(
  id: number,
  values: Omit<typeof item.$inferInsert, 'userId'>
) {
  const parsed = updateUserPrefsSchema.parse(values);
  const userId = await getServerUID();

  await db
    .update(item)
    .set(parsed)
    .where(and(eq(item.id, id), eq(item.userId, userId)));

  return { status: 'ok' };
}
