import 'server-only';

import { db } from '../db';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { item } from '@/schema';
import { isRedirectError } from 'next/dist/client/components/redirect-error';

export async function deleteItem(id: number) {
  try {
    if (!id || !Number.isInteger(id)) return { status: 'error' };

    const userId = await getServerUID();
    await db.delete(item).where(and(eq(item.id, id), eq(item.userId, userId)));

    return { status: 'ok' };
  } catch (error) {
    if (isRedirectError(error)) throw error;
    console.error('Can not delete item', error);
    return { status: 'error' };
  }
}
