import 'server-only';

import { Resend } from 'resend';
import { OtpEmailTemplate } from './templates/otp';

const resend = new Resend(process.env.RESEND_API_KEY ?? 'test');

export async function sendOtpEmail(otp: string, email: string) {
  if (process.env.NODE_ENV === 'development') {
    console.log(`>>>> OTP ${otp} <<<<`);

    return;
  }

  const { data, error } = await resend.emails.send({
    from: 'Pig <onboarding@mail.shpsm.dev>',
    to: [email],
    subject: `OTP ${otp}`,
    react: OtpEmailTemplate({ otp }),
  });

  console.log({ data, error });
}
