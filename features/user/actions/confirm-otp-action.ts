'use server';
import { auth } from '@/lib/auth/auth';

export async function confirmOtpAction(formData: FormData) {
  const email = String(formData.get('email'));
  const otp = String(formData.get('otp'));

  console.log({ otp, email });

  const data = await auth.api.signInEmailOTP({
    body: {
      otp,
      email,
    },
  });

  console.log({ data });

  return { ok: true };
}
