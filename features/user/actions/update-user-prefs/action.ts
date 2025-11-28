'use server';

import { updateUserPrefs } from '@/lib/db/user/update-prefs';
import { revalidateTag } from 'next/cache';
import z from 'zod';
import { formatValidationErrors } from '@/lib/utils';
import { updateUserPrefsSchema, UpdateUserPrefsSchemaType } from './schema';

export async function updateUserPrefsAction(data: UpdateUserPrefsSchemaType) {
  try {
    const parsedInput = updateUserPrefsSchema.parse(data);

    await updateUserPrefs({ currencyLabel: parsedInput.currencyLabel });
    revalidateTag('user-prefs', 'max');

    return { data: { ok: true } };
  } catch (error) {
    if (error instanceof z.ZodError)
      return {
        validationErrors:
          formatValidationErrors<UpdateUserPrefsSchemaType>(error),
      };

    console.error('Server error:', error);
    return { serverError: 'Update failed' };
  }
}
