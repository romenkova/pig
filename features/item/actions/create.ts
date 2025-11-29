'use server';

import { createItem, CreateItemInput } from '@/lib/db/item/create';
import { revalidatePath } from 'next/cache';
import { ItemSchemaType } from './item-schema';
import z from 'zod';
import { formatValidationErrors } from '@/lib/utils';

export async function createItemAction(data: CreateItemInput) {
  try {
    const { status } = await createItem(data);
    revalidatePath('/');

    return { data: { status } };
  } catch (error) {
    if ((error as { message: string })?.message === 'Unauthorized') throw error;

    if (error instanceof z.ZodError)
      return {
        validationErrors: formatValidationErrors<ItemSchemaType>(error),
      };

    // TODO: should be through logger
    console.error('Server error:', error);
    return { serverError: 'Creation failed' };
  }
}
