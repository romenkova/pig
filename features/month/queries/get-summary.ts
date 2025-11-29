import { getItems } from '@/lib/db/item/get-many';
import { Summary } from '../types';
import { slugToDaysCount } from '@/lib/utils';

interface IFilters {
  month?: string;
}

export const getSummaryQuery = async ({
  month,
}: IFilters): Promise<Summary> => {
  if (!month) return { total: {}, diff: 0, daily: 0, daysCount: 0 };

  const { data: items } = await getItems({ month });

  const totalIncome =
    items
      ?.filter(({ type }) => type === 'income')
      .reduce((acc, item) => {
        return acc + (item.amount ?? 0);
      }, 0) ?? 0;

  const totalExpense =
    items
      ?.filter(({ type }) => type === 'expense')
      .reduce((acc, item) => {
        return acc + (item.amount ?? 0);
      }, 0) ?? 0;

  const daysCount = slugToDaysCount(month) ?? 1;

  const diff = totalIncome - totalExpense;
  const daily = diff / daysCount;

  return {
    total: { income: totalIncome, expense: totalExpense },
    diff,
    daily,
    daysCount,
  };
};
