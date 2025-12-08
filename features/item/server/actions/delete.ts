'use server';

import { deleteItem } from '@/lib/db/item/delete';
import { logger } from '@/lib/utils';
import { UnauthorizedError } from '@/types/errors';
import { revalidatePath } from 'next/cache';
import { unauthorized } from 'next/navigation';

export async function deleteItemAction(id: number) {
  try {
    if (!id || !Number.isInteger(id)) return { data: { status: 'error' } };

    const { status } = await deleteItem(id);
    revalidatePath('/');

    return { data: { status } };
  } catch (error) {
    if (error instanceof UnauthorizedError) unauthorized();

    logger.error('Can not delete item:', error);
    return { serverError: 'Delete failed' };
  }
}
