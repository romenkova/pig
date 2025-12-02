import { ItemSelect } from '@/lib/db/types';

export const repeatsOptions: {
  id: ItemSelect['repeats'];
  label: string;
}[] = [
  { id: 'none', label: 'no repeat' },
  { id: 'daily', label: 'day' },
  { id: 'monthly', label: 'month' },
  { id: 'annually', label: 'year' },
];
