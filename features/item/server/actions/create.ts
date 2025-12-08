'use server';

import { createItem, CreateItemInput } from '@/lib/db/item/create';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { formatValidationErrors } from '@/lib/utils';
import { UnauthorizedError } from '@/types/errors';
import { unauthorized } from 'next/navigation';

export async function createItemAction(data: CreateItemInput) {
  try {
    const { status } = await createItem(data);
    revalidatePath('/');

    return { data: { status } };
  } catch (error) {
    if (error instanceof UnauthorizedError) unauthorized();

    if (error instanceof z.ZodError)
      return {
        validationErrors: formatValidationErrors<CreateItemInput>(error),
      };

    // TODO: should be through logger
    console.error('Server error:', error);
    return { serverError: 'Creation failed' };
  }
}
