'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { formatValidationErrors } from '@/lib/utils';
import { updateItem, UpdateItemInput } from '@/lib/db/item/update';
import { UnauthorizedError } from '@/types/errors';
import { unauthorized } from 'next/navigation';

export async function updateItemAction(id: number, data: UpdateItemInput) {
  try {
    const { status } = await updateItem(id, data);
    revalidatePath('/');

    return { data: { status } };
  } catch (error) {
    if (error instanceof UnauthorizedError) unauthorized();

    if (error instanceof z.ZodError)
      return {
        validationErrors: formatValidationErrors<UpdateItemInput>(error),
      };

    // TODO: should be through logger
    console.error('Server error:', error);
    return { serverError: 'Update failed' };
  }
}
