'use server';
import { createItem } from '@/lib/db/items/create-item';
import { revalidatePath } from 'next/cache';

export async function createItemAction(formData: FormData) {
  const payload = {
    name: String(formData.get('name')),
    description: String(formData.get('description')),
    amount: Number(formData.get('amount')),
  };

  await createItem(payload);
  revalidatePath('/');

  return { ok: true };
}
