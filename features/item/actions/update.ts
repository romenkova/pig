'use server';

import { updateItem } from '@/lib/db/item/update';
import { ItemUpdate } from '@/lib/db/types';
import { revalidatePath } from 'next/cache';

export async function updateItemAction(formData: FormData) {
  const payload = {
    name: String(formData.get('name')),
    description: String(formData.get('description')),
    amount: Number(formData.get('amount')),
    type: String(formData.get('type')),
    category: String(formData.get('category')),
  };

  const id = Number(formData.get('id'));

  await updateItem(id, payload as ItemUpdate);
  revalidatePath('/');

  return { ok: true };
}
