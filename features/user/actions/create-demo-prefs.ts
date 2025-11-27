'use server';
import { updateUserPrefs } from '@/lib/db/user/update-prefs';
import { revalidatePath } from 'next/cache';

export async function createDemoPrefsAction() {
  updateUserPrefs({ currencyLabel: '$' });
  revalidatePath('/');

  return { ok: true };
}
