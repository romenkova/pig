'use server';

import { deleteItem } from '@/lib/db/item/delete';
import { UnauthorizedError } from '@/types/errors';
import { revalidatePath } from 'next/cache';

export async function deleteItemAction(id: number) {
  try {
    if (!id) return { data: { status: 'error' } };

    const { status } = await deleteItem(id);
    revalidatePath('/');

    return { data: { status } };
  } catch (error) {
    if (error instanceof UnauthorizedError) throw error;

    console.error('Can not delete item:', error);
    return { serverError: 'Delete failed' };
  }
}
