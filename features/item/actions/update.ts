'use server';

import { updateItem } from '@/lib/db/item/update';
import { revalidatePath } from 'next/cache';

export async function updateItemAction(id: number, formData: FormData) {
  const payload = {
    name: String(formData.get('name')),
    description: String(formData.get('description')),
    amount: Number(formData.get('amount')),
  };

  await updateItem(id, payload);
  revalidatePath('/');

  return { ok: true };
}
