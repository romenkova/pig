'use server';

import { createItem, CreateItemInput } from '@/lib/db/item/create';
import { getCurrentMonthSlug } from '@/lib/utils';
import { UnauthorizedError } from '@/types/errors';
import { revalidatePath } from 'next/cache';

export async function createDemoItemsAction() {
  try {
    const demoItems: CreateItemInput[] = [
      {
        name: 'Salary',
        description: 'My monthly salary',
        amount: 5400,
        type: 'income',
        month: getCurrentMonthSlug(),
        category: 'work',
        repeats: 'none',
        atDay: 0,
        repeatsCount: 0,
        startPay: new Date(0),
      },
      {
        name: 'House Utilities',
        description: 'Electricity',
        amount: 320,
        type: 'expense',
        month: getCurrentMonthSlug(),
        category: 'utilities',
        repeats: 'none',
        atDay: 0,
        repeatsCount: 0,
        startPay: new Date(),
      },
      {
        name: 'Netflix',
        description: 'Electricity',
        amount: 320,
        type: 'subscription',
        month: getCurrentMonthSlug(),
        category: 'entertainment',
        repeats: 'monthly',
        atDay: 15,
        repeatsCount: 0,
        startPay: new Date(),
      },
    ];

    await Promise.all(demoItems.map((data) => createItem(data)));

    revalidatePath('/');

    return { status: 'ok' };
  } catch (error) {
    if (error instanceof UnauthorizedError) throw error;

    console.error('Can not create demo items', error);
    return { status: 'error' };
  }
}
