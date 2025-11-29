import { categories, types } from '@/schema';
import z from 'zod';

export const itemSchema = z.object({
  name: z.string('Invalid value').min(1, 'Can not be empty'),
  description: z.string('Invalid value').min(1, 'Can not be empty'),
  amount: z.coerce.number<number>('Invalid value').positive().max(5000000),
  type: z.enum(types),
  month: z.string('Invalid value'),
  category: z.enum(categories),
});

export type ItemSchemaType = z.infer<typeof itemSchema>;
