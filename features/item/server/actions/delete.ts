'use server';

import { deleteItem } from '@/lib/db/item/delete';
import { revalidatePath } from 'next/cache';

export async function deleteItemAction(id: number) {
  try {
    if (!id) return { data: { status: 'error' } };

    const { status } = await deleteItem(id);
    revalidatePath('/');

    return { data: { status } };
  } catch (error) {
    console.error('Can not delete item:', error);
    return { serverError: 'Delete failed' };
  }
}
