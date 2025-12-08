'use server';

import { updateUserPrefs } from '@/lib/db/user/update-prefs';
import { logger } from '@/lib/utils';
import { revalidatePath } from 'next/cache';

export async function createDemoPrefsAction() {
  try {
    await updateUserPrefs({ currencyLabel: '$' });
    revalidatePath('/');

    return { status: 'ok' };
  } catch (error) {
    logger.error('Server error:', error);
    return { status: 'error' };
  }
}
