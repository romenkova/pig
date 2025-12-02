import { categories, repeats, types } from '@/schema';
import z from 'zod';

export const itemSchema = z.object({
  name: z.string('Invalid value').min(1, 'Can not be empty'),
  description: z.string('Invalid value'),
  amount: z.coerce.number<number>('Invalid value').positive().max(5000000),
  type: z.enum(types),
  month: z.string('Invalid value').min(1, 'Can not be empty'),
  category: z.enum(categories),
  atDay: z.coerce.number<number>('Invalid value').min(0).max(31),
  startPay: z.coerce.date<Date>('Invalid value'),
  repeatsCount: z.coerce.number<number>('Invalid value').min(0),
  repeats: z.enum(repeats),
});

export type ItemSchemaType = z.infer<typeof itemSchema>;
