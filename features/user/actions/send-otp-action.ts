'use server';
import { auth } from '@/lib/auth/auth';

export async function sendOtpAction(formData: FormData) {
  const email = String(formData.get('email'));

  await auth.api.sendVerificationOTP({
    body: {
      email: email,
      type: 'sign-in',
    },
  });

  return { ok: true, email };
}
