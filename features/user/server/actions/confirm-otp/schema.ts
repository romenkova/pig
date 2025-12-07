import { z } from 'zod';

export const confirmOtpSchema = z.object({
  anonUID: z.string('Invalid value').optional(),
  email: z.email('Invalid value'),
  otp: z.string('Invalid value').length(6),
});

export type ConfirmOtpSchemaType = z.infer<typeof confirmOtpSchema>;
