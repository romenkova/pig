import 'server-only';

import { db } from '../db';
import { userPrefs } from '../schema';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { getUserPrefs } from './get-prefs';

export type UpdatePrefsInput = Omit<typeof userPrefs.$inferInsert, 'userId'>;

export async function updateUserPrefs(values: UpdatePrefsInput) {
  const userId = await getServerUID();
  const existingPrefs = await getUserPrefs(userId);

  if (!existingPrefs?.id)
    await db
      .insert(userPrefs)
      .values({ userId })
      .onConflictDoUpdate({
        target: userPrefs.id,
        set: { ...values, userId },
      });
  else {
    await db.update(userPrefs).set(values);
  }

  return 'ok';
}
