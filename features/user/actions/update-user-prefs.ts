'use server';

import { UpdatePrefsInput, updateUserPrefs } from '@/lib/db/user/update-prefs';
import { revalidatePath } from 'next/cache';

export async function updateItemAction(values: UpdatePrefsInput) {
  await updateUserPrefs(values);
  revalidatePath('/');

  return { ok: true };
}
