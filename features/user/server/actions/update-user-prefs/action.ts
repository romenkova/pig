'use server';

import { revalidateTag } from 'next/cache';
import { z } from 'zod';
import { updateUserPrefs } from '@/lib/db/user/update-prefs';
import { formatValidationErrors } from '@/lib/utils';
import { UpdateUserPrefsSchemaType } from './schema';

export async function updateUserPrefsAction(data: UpdateUserPrefsSchemaType) {
  try {
    const { status } = await updateUserPrefs({
      currencyLabel: data.currencyLabel,
    });

    revalidateTag('user-prefs', 'max');

    return { data: { status } };
  } catch (error) {
    if (error instanceof z.ZodError)
      return {
        validationErrors:
          formatValidationErrors<UpdateUserPrefsSchemaType>(error),
      };

    // TODO: should be through logger
    console.error('Server error:', error);
    return { serverError: 'Update failed' };
  }
}
