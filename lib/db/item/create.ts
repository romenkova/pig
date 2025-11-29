import 'server-only';

import { db } from '../db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { item } from '@/schema';
import { createSelectSchema } from 'drizzle-zod';
import z from 'zod';

export const updateUserPrefsSchema = createSelectSchema(item).omit({
  userId: true,
  id: true,
  createdAt: true,
});

export type CreatePrefsInput = z.infer<typeof updateUserPrefsSchema>;

export async function createItem(
  values: Omit<typeof item.$inferInsert, 'userId'>
) {
  const userId = await getServerUID();

  const parsed = updateUserPrefsSchema.parse(values);

  await db.insert(item).values({ ...parsed, userId });

  return { status: 'ok' };
}
