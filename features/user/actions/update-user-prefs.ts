'use server';

import { updateUserPrefs } from '@/lib/db/user/update-prefs';
import { revalidateTag } from 'next/cache';

export async function updateUserPrefsAction(formData: FormData) {
  const currencyLabel = String(formData.get('currencyLabel'));
  await updateUserPrefs({ currencyLabel });
  revalidateTag('user-prefs', 'max');

  return { ok: true };
}
