'use server';
import { deleteItem } from '@/lib/db/item/delete';
import { revalidatePath } from 'next/cache';

export async function deleteItemAction(id: number) {
  try {
    const { status } = await deleteItem(id);
    revalidatePath('/');

    return { data: { status } };
  } catch (error) {
    if ((error as { message: string })?.message === 'Unauthorized') throw error;

    console.error('Can not delete item:', error);
    return { data: { status: 'error' } };
  }
}
