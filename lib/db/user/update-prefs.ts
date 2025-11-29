import 'server-only';

import { db } from '../db';
import { userPrefs } from '@schema';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { createSelectSchema } from 'drizzle-zod';
import z from 'zod';

export const userPrefsSchema = createSelectSchema(userPrefs).omit({
  userId: true,
  id: true,
});

export type UserPrefsSchema = z.infer<typeof userPrefsSchema>;

export async function updateUserPrefs(values: UserPrefsSchema) {
  const userId = await getServerUID();
  const updatedValues = { ...values };

  const parsed = userPrefsSchema.parse(updatedValues);

  await db
    .insert(userPrefs)
    .values({ ...parsed, userId })
    .onConflictDoUpdate({
      target: userPrefs.userId,
      set: parsed,
    });

  return { status: 'ok' };
}
