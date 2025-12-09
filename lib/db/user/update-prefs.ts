import 'server-only';

import { db } from '../db';
import { userPrefs } from '@schema';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { UnauthorizedError } from '@/types/errors';
import { unauthorized } from 'next/navigation';

export const userPrefsSchema = createSelectSchema(userPrefs).omit({
  userId: true,
  id: true,
});

export type UserPrefsSchema = z.infer<typeof userPrefsSchema>;

export async function updateUserPrefs(values: UserPrefsSchema) {
  try {
    const userId = await getServerUID();
    const parsed = userPrefsSchema.parse(values);

    await db
      .insert(userPrefs)
      .values({ ...parsed, userId })
      .onConflictDoUpdate({
        target: userPrefs.userId,
        set: parsed,
      });

    return { status: 'ok' };
  } catch (error) {
    if (error instanceof UnauthorizedError) unauthorized();

    if (error instanceof z.ZodError) throw error;

    return { status: 'error' };
  }
}
