'use server';
import { deleteItem } from '@/lib/db/item/delete';
import { revalidatePath } from 'next/cache';

export async function deleteItemAction(id: number) {
  if (!id) return;

  await deleteItem(id);
  revalidatePath('/');

  return { ok: true };
}
