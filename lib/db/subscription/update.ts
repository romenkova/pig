import 'server-only';

import { db } from '../db';
import { subscription } from '@schema';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { createUpdateSchema } from 'drizzle-zod';
import z from 'zod';
import { UnauthorizedError } from '@/types/errors';

export const updateSubscriptionSchema = createUpdateSchema(subscription).omit({
  userId: true,
  createdAt: true,
});

export type UpdateSubscriptionInput = z.infer<typeof updateSubscriptionSchema>;

export async function updateSubscription(
  id: number,
  values: UpdateSubscriptionInput
) {
  try {
    if (!id) return { status: 'error' };
    const parsed = updateSubscriptionSchema.parse(values);
    const userId = await getServerUID();

    await db
      .update(subscription)
      .set(parsed)
      .where(and(eq(subscription.id, id), eq(subscription.userId, userId)));

    return { status: 'ok' };
  } catch (error) {
    if (error instanceof UnauthorizedError) throw error;

    if (error instanceof z.ZodError) throw error;

    return { status: 'error' };
  }
}
