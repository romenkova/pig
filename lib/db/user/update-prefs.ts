import 'server-only';

import { db } from '../db';
import { userPrefs } from '../schema';
import { getServerUID } from '@/lib/auth/get-server-uid';

export type UpdatePrefsInput = Omit<typeof userPrefs.$inferInsert, 'userId'>;

export async function updateUserPrefs(values: UpdatePrefsInput) {
  const userId = await getServerUID();

  await db
    .insert(userPrefs)
    .values({ userId })
    .onConflictDoUpdate({
      target: userPrefs.id,
      set: { ...values, userId },
    });

  return 'ok';
}
