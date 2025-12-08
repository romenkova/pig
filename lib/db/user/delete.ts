import 'server-only';

import { db } from '../db';
import { user } from '@schema';
import { eq } from 'drizzle-orm';
import { logger } from '@/lib/utils';

export async function deleteUser(id: string) {
  try {
    if (!id) return { status: 'error' };

    await db.delete(user).where(eq(user.id, id));
    return { status: 'ok' };
  } catch (error) {
    logger.error('Can not delete user', error);
    return { status: 'error' };
  }
}
