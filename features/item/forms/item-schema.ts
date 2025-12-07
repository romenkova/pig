import { categories, repeats, types } from '@/schema';
import { z } from 'zod';

export const itemSchema = z
  .object({
    name: z.string('Invalid value').min(1, 'Can not be empty'),
    description: z.string('Invalid value'),
    amount: z.coerce.number<number>('Invalid value').positive().max(5000000),
    type: z.enum(types),
    month: z.string('Invalid value').min(1, 'Can not be empty'),
    category: z.enum(categories),
    startPay: z.string('Invalid value').nullable().optional(),
    repeatsCount: z.coerce.number<number>('Invalid value').min(0),
    repeats: z.enum(repeats),
  })

  .superRefine((data, ctx) => {
    if (data.type !== 'subscription') return;
    if (data.repeats !== 'none' && !data.startPay) {
      ctx.addIssue({
        code: 'custom',
        message: 'Start payment date is required for recurring subscriptions',
        path: ['startPay'],
      });
    }

    if (data.repeats === 'none') {
      ctx.addIssue({
        code: 'custom',
        message: 'Repeat interval is required for recurring subscriptions',
        path: ['repeats'],
      });
    }

    if (data.repeatsCount === 0) {
      ctx.addIssue({
        code: 'custom',
        message: 'Repeat interval should not be 0',
        path: ['repeatsCount'],
      });
    }
  });
export type ItemSchemaType = z.infer<typeof itemSchema>;
