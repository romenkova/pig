import 'server-only';

import { db } from '../db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { subscription } from '@/schema';
import { createSelectSchema } from 'drizzle-zod';
import z from 'zod';
import { UnauthorizedError } from '@/types/errors';

export const createSubscriptionSchema = createSelectSchema(subscription).omit({
  userId: true,
  id: true,
  createdAt: true,
});

export type CreateSubscriptionInput = z.infer<typeof createSubscriptionSchema>;

export async function createSubscription(values: CreateSubscriptionInput) {
  try {
    const userId = await getServerUID();
    const parsed = createSubscriptionSchema.parse(values);
    await db.insert(subscription).values({ ...parsed, userId });

    return { status: 'ok' };
  } catch (error) {
    if (error instanceof UnauthorizedError) throw error;

    if (error instanceof z.ZodError) throw error;

    return { status: 'error' };
  }
}
