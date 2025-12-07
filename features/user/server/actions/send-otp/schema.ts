import { z } from 'zod';

export const sendOtpSchema = z.object({
  email: z.email('Wrong email'),
});

export type SendOtpSchemaType = z.infer<typeof sendOtpSchema>;
