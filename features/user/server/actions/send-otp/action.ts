'use server';

import { auth } from '@/lib/auth/auth';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';
import { formatValidationErrors } from '@/lib/utils';
import { SendOtpSchemaType } from './schema';

export async function sendOtpAction(data: SendOtpSchemaType) {
  try {
    await auth.api.sendVerificationOTP({
      body: {
        email: data.email,
        type: 'sign-in',
      },
    });

    revalidateTag('user-prefs', 'max');

    return { data: { status: 'ok' } };
  } catch (error) {
    if (error instanceof z.ZodError)
      return {
        validationErrors: formatValidationErrors<SendOtpSchemaType>(error),
      };

    // TODO: should be through logger
    console.error('Server error:', error);
    return {
      serverError: 'Can not send verification, please try again later.',
    };
  }
}
