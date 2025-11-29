import 'server-only';

import { db } from '../db';
import { user } from '@schema';
import { eq } from 'drizzle-orm';

export async function deleteUser(id: string) {
  try {
    if (!id) return { status: 'error' };

    await db.delete(user).where(eq(user.id, id));
    return { status: 'ok' };
  } catch (error) {
    console.error('Can not delete user', error);
    return { status: 'error' };
  }
}
