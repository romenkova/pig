import { ItemSelect } from '@/lib/db/types';

export type UseItemDateParams = Pick<
  ItemSelect,
  'repeats' | 'repeatsCount' | 'startPay'
> & { currentDate?: Date };
