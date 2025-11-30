'use server';

import { createItem } from '@/lib/db/item/create';
import { getCurrentMonthSlug } from '@/lib/utils';
import { UnauthorizedError } from '@/types/errors';
import { revalidatePath } from 'next/cache';

export async function createDemoItemsAction() {
  try {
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
    ] as const;

    await Promise.all(demoItems.map((data) => createItem(data)));

    revalidatePath('/');

    return { status: 'ok' };
  } catch (error) {
    if (error instanceof UnauthorizedError) throw error;

    console.error('Can not create demo items', error);
    return { status: 'error' };
  }
}
