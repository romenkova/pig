import 'server-only';

import { db } from '../db';
import { and, desc, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';

import { subscription } from '@/schema';
import { UnauthorizedError } from '@/types/errors';

import { SubscriptionSelect } from '../types';

interface IFilters {
  category?: SubscriptionSelect['category'];
}

export async function getSubscriptions({ category }: IFilters) {
  try {
    const userId = await getServerUID();

    const filters = [eq(subscription.userId, userId)];

    if (category) filters.push(eq(subscription.category, category));

    const subscriptions = await db
      .select()

      .from(subscription)
      .where(and(...filters))

      .orderBy(desc(subscription.createdAt));

    return { status: 'ok', data: subscriptions };
  } catch (error) {
    if (error instanceof UnauthorizedError) throw error;

    console.error('Can not get subscriptions', error);
    return { status: 'error', data: null };
  }
}
