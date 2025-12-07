'use server';

import { updateUserPrefs } from '@/lib/db/user/update-prefs';
import { revalidatePath } from 'next/cache';

export async function createDemoPrefsAction() {
  try {
    await updateUserPrefs({ currencyLabel: '$' });
    revalidatePath('/');

    return { status: 'ok' };
  } catch (error) {
    console.error('Server error:', error);
    return { status: 'error' };
  }
}
