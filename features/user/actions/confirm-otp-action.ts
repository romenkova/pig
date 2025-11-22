'use server';
import { auth } from '@/lib/auth/auth';

export async function confirmOtpAction(formData: FormData) {
  const email = String(formData.get('email'));
  const otp = String(formData.get('otp'));

  await auth.api.signInEmailOTP({
    body: {
      otp,
      email,
    },
  });

  return { ok: true };
}
