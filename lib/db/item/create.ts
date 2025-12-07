import 'server-only';

import { db } from '../db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { item } from '@/schema';
import { createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { isRedirectError } from 'next/dist/client/components/redirect-error';

export const createItemSchema = createSelectSchema(item).omit({
  userId: true,
  id: true,
  createdAt: true,
});

export type CreateItemInput = z.infer<typeof createItemSchema>;

export async function createItem(values: CreateItemInput) {
  try {
    const userId = await getServerUID();

    const parsed = createItemSchema.parse(values);

    await db.insert(item).values({ ...parsed, userId });

    return { status: 'ok' };
  } catch (error) {
    if (isRedirectError(error)) throw error;

    if (error instanceof z.ZodError) throw error;

    return { status: 'error' };
  }
}
