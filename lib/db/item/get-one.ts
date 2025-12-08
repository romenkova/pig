import 'server-only';

import { db } from '../db';
import { item } from '@schema';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { UnauthorizedError } from '@/types/errors';
import { unauthorized } from 'next/navigation';
import { logger } from '@/lib/utils';

export async function getItem(id: number | null) {
  try {
    const userId = await getServerUID();
    if (!id) return { status: 'error', data: null };

    const posts = await db
      .select()
      .from(item)
      .where(and(eq(item.userId, userId), eq(item.id, id)));

    return { status: 'ok', data: posts[0] };
  } catch (error) {
    if (error instanceof UnauthorizedError) unauthorized();

    logger.error('Can not get item', error);
    return { status: 'error', data: null };
  }
}
