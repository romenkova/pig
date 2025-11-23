'use server';
import { createItem } from '@/lib/db/item/create';
import { ItemUpdate } from '@/lib/db/types';
import { getCurrentMonthSlug } from '@/lib/utils';
import { revalidatePath } from 'next/cache';

export async function createDemoItemsAction() {
  const demoItems = [
    {
      name: 'Salary',
      description: 'My monthly salary',
      amount: 5400,
      type: 'income',
      month: getCurrentMonthSlug(),
      category: 'work',
    },
    {
      name: 'House Utilities',
      description: 'Electricity',
      amount: 320,
      type: 'expense',
      month: getCurrentMonthSlug(),
      category: 'utilities',
    },
  ];

  await Promise.allSettled(
    demoItems.map((data) => createItem(data as ItemUpdate))
  );

  revalidatePath('/');

  return { ok: true };
}
