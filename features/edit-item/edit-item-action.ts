'use server';

import { updateItem } from '@/lib/db/items/update-item';
import { revalidatePath } from 'next/cache';

export async function createItemAction(id: number, formData: FormData) {
  const payload = {
    name: String(formData.get('name')),
    description: String(formData.get('description')),
    amount: Number(formData.get('amount')),
  };

  await updateItem(id, payload);
  revalidatePath('/');

  return { ok: true };
}
