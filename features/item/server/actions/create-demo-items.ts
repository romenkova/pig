'use server';

import { createItem, CreateItemInput } from '@/lib/db/item/create';
import { getCurrentMonthSlug, logger } from '@/lib/utils';
import { UnauthorizedError } from '@/types/errors';
import { revalidatePath } from 'next/cache';
import { unauthorized } from 'next/navigation';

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
        repeatsCount: 0,
        startPay: new Date(),
      },
      {
        name: 'House Utilities',
        description: 'Electricity',
        amount: 320,
        type: 'expense',
        month: getCurrentMonthSlug(),
        category: 'utilities',
        repeats: 'none',
        repeatsCount: 0,
        startPay: new Date(),
      },
      {
        name: 'Netflix',
        description: 'Streaming service subscription',
        amount: 320,
        type: 'subscription',
        month: getCurrentMonthSlug(),
        category: 'entertainment',
        repeats: 'monthly',
        repeatsCount: 0,
        startPay: new Date(),
      },
    ];

    await Promise.all(demoItems.map((data) => createItem(data)));

    revalidatePath('/');

    return { status: 'ok' };
  } catch (error) {
    if (error instanceof UnauthorizedError) unauthorized();

    logger.error('Can not create demo items', error);
    return { status: 'error' };
  }
}
