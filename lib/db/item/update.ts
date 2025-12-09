import 'server-only';

import { db } from '../db';
import { item } from '@schema';
import { and, eq } from 'drizzle-orm';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { createUpdateSchema } from 'drizzle-zod';
import { z } from 'zod';
import { UnauthorizedError } from '@/types/errors';
import { unauthorized } from 'next/navigation';

export const updateItemSchema = createUpdateSchema(item).omit({
  userId: true,
  createdAt: true,
});

export type UpdateItemInput = z.infer<typeof updateItemSchema>;

export async function updateItem(id: number, values: UpdateItemInput) {
  try {
    if (!id) return { status: 'error' };

    const parsed = updateItemSchema.parse(values);
    const userId = await getServerUID();

    await db
      .update(item)
      .set(parsed)
      .where(and(eq(item.id, id), eq(item.userId, userId)));

    return { status: 'ok' };
  } catch (error) {
    if (error instanceof UnauthorizedError) unauthorized();

    if (error instanceof z.ZodError) throw error;

    return { status: 'error' };
  }
}
