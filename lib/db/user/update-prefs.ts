import 'server-only';

import { db } from '../db';
import { userPrefs } from '@schema';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { createSelectSchema } from 'drizzle-zod';
import z from 'zod';

export const updateUserPrefsSchema = createSelectSchema(userPrefs).omit({
  userId: true,
  id: true,
});

export type UpdatePrefsInput = z.infer<typeof updateUserPrefsSchema>;

export async function updateUserPrefs(values: UpdatePrefsInput) {
  try {
    const userId = await getServerUID();
    const updatedValues = { ...values };

    const parsed = updateUserPrefsSchema.parse(updatedValues);

    await db
      .insert(userPrefs)
      .values({ ...parsed, userId })
      .onConflictDoUpdate({
        target: userPrefs.userId,
        set: parsed,
      });

    return { status: 'ok' };
  } catch (error) {
    console.error('Error updating user prefs:', error);
    throw new Error('Failed to update preferences');
  }
}
