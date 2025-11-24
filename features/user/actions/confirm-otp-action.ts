'use server';
import { auth } from '@/lib/auth/auth';
import { transferItemsToUser } from '@/lib/db/item/transfer-to-user';
import { deleteUser } from '@/lib/db/user/delete';
import { transferPrefsToUser } from '@/lib/db/user/transfer-to-user';

export async function confirmOtpAction(formData: FormData) {
  const anonUID = String(formData.get('uid'));
  const email = String(formData.get('email'));
  const otp = String(formData.get('otp'));

  const newSession = await auth.api.signInEmailOTP({
    body: {
      otp,
      email,
    },
  });

  if (anonUID) {
    const newUserId = newSession.user.id;
    await transferItemsToUser(anonUID, newUserId);
    await transferPrefsToUser(anonUID, newUserId);
    await deleteUser(anonUID);
  }

  return { ok: true };
}
