import { getItems } from '@/lib/db/item/get-many';
import { Summary } from '../types';
import {
  slugToDaysCount,
  getNextPayment,
  isPaymentInMonth,
  slugToDate,
} from '@/lib/utils';

interface IFilters {
  month?: string;
}

export const getSummaryQuery = async ({
  month,
}: IFilters): Promise<Summary> => {
  if (!month) return { total: {}, diff: 0, daily: 0, daysCount: 0 };

  const { data: items } = await getItems({ month });
  const { data: subs } = await getItems({ type: 'subscription' });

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

  const totalSubs =
    subs
      ?.filter(({ repeats, repeatsCount, startPay, name }) => {
        console.log({ name });
        const nextPayment = getNextPayment({
          repeats,
          repeatsCount,
          startPay,
          currentDate: slugToDate(month) ?? undefined,
        });
        console.log({ nextPayment });
        return isPaymentInMonth(nextPayment, month);
      })
      .reduce((acc, item) => {
        return acc + (item.amount ?? 0);
      }, 0) ?? 0;

  const daysCount = slugToDaysCount(month) ?? 1;

  const diff = totalIncome - totalExpense - totalSubs;
  const daily = diff / daysCount;

  return {
    total: { income: totalIncome, expense: totalExpense, subs: totalSubs },
    diff,
    daily,
    daysCount,
  };
};
