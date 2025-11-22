'use server';
import { createItem } from '@/lib/db/item/create';
import { ItemUpdate } from '@/lib/db/types';
import { revalidatePath } from 'next/cache';

export async function createItemAction(formData: FormData) {
  const payload = {
    name: String(formData.get('name')),
    description: String(formData.get('description')),
    amount: Number(formData.get('amount')),
    type: String(formData.get('type')),
    month: String(formData.get('month')),
    category: String(formData.get('category')),
  };

  await createItem(payload as ItemUpdate);
  revalidatePath('/');

  return { ok: true };
}
