import 'server-only';

import { db } from '../db';
import { user } from '../schema';
import { eq } from 'drizzle-orm';

export async function deleteUser(id: string) {
  await db.delete(user).where(eq(user.id, id));
  return 'ok';
}
