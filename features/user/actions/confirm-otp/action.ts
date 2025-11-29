'use server';

import z from 'zod';
import { auth } from '@/lib/auth/auth';
import { deleteUser } from '@/lib/db/user/delete';
import { transferPrefsToUser } from '@/lib/db/user/transfer-to-user';
import { transferItemsToUser } from '@/lib/db/item/transfer-to-user';
import { formatValidationErrors } from '@/lib/utils';
import { ConfirmOtpSchemaType } from './schema';

export async function confirmOtpAction(data: ConfirmOtpSchemaType) {
  try {
    const newSession = await auth.api.signInEmailOTP({
      body: {
        otp: data.otp,
        email: data.email,
      },
    });

    if (data.anonUID) {
      const newUserId = newSession.user.id;

      // TODO: can be a transaction
      await transferItemsToUser(data.anonUID, newUserId);
      await transferPrefsToUser(data.anonUID, newUserId);
      await deleteUser(data.anonUID);
    }

    return { data: { status: 'ok' } };
  } catch (error) {
    if (error instanceof z.ZodError)
      return {
        validationErrors: formatValidationErrors<ConfirmOtpSchemaType>(error),
      };

    if ((error as { body: { code: string } })?.body?.code === 'INVALID_OTP')
      return {
        validationErrors: [
          {
            fieldName: 'otp' as keyof ConfirmOtpSchemaType,
            message: 'Wrong code, please try again',
          },
        ],
      };

    // TODO: needs testing as it's not clear what error codes are returned
    if ((error as { status: number; message: string })?.status === 429)
      return { serverError: 'Too many attempts, try again later' };

    return { serverError: 'Can not verify code' };
  }
}
