'use server';

import { revalidatePath } from 'next/cache';
import { ItemSchemaType } from './item-schema';
import z from 'zod';
import { formatValidationErrors } from '@/lib/utils';
import { updateItem, UpdateItemInput } from '@/lib/db/item/update';

export async function updateItemAction(id: number, data: UpdateItemInput) {
  try {
    const { status } = await updateItem(id, data);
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
    return { serverError: 'Update failed' };
  }
}
