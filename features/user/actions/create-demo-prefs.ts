'use server';
import { updateUserPrefs } from '@/lib/db/user/update-prefs';
import { revalidatePath } from 'next/cache';

export async function createDemoPrefsAction() {
  try {
    updateUserPrefs({ currencyLabel: '$' });
    revalidatePath('/');

    return { ok: true };
  } catch (error) {
    console.error('Server error:', error);
    return { ok: false };
  }
}
