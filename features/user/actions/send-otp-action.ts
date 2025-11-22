'use server';
import { auth } from '@/lib/auth/auth';

export async function sendOtpAction(formData: FormData) {
  const email = String(formData.get('email'));

  const data = await auth.api.sendVerificationOTP({
    body: {
      email: email,
      type: 'sign-in',
    },
  });

  console.log({ data });

  return { ok: true };
}
