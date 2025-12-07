import { z } from 'zod';

export const updateUserPrefsSchema = z.object({
  currencyLabel: z
    .string('Invalid value')
    .min(1, 'Currency label cannot be empty.')
    .max(10, 'Currency label is too long (max 10 characters).'),
});

export type UpdateUserPrefsSchemaType = z.infer<typeof updateUserPrefsSchema>;
