import 'server-only';

import { db } from '../db';
import { and, desc, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { item } from '@/schema';
import { UnauthorizedError } from '@/types/errors';
import { ItemSelect } from '../types';
import { unauthorized } from 'next/navigation';
import { logger } from '@/lib/utils';

interface IFilters {
  month?: string;
  type?: ItemSelect['type'];
}

export async function getItems({ month, type }: IFilters) {
  try {
    const userId = await getServerUID();
    const filters = [eq(item.userId, userId)];

    if (month) filters.push(eq(item.month, month));
    if (type) filters.push(eq(item.type, type));

    const posts = await db
      .select()
      .from(item)
      .where(and(...filters))
      .orderBy(desc(item.createdAt));

    return { status: 'ok', data: posts };
  } catch (error) {
    if (error instanceof UnauthorizedError) unauthorized();

    logger.error('Can not get items', error);
    return { status: 'error', data: null };
  }
}
