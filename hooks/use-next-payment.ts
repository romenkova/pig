import { ItemSelect } from '@/lib/db/types';

export type UseItemDateParams = Pick<
  ItemSelect,
  'repeats' | 'repeatsCount' | 'startPay'
>;

export function useNextPayment({
  repeats,
  repeatsCount,
  startPay,
}: UseItemDateParams): Date | null {
  if (!startPay) return null;
  if (repeats === 'none') return null;

  const now = new Date();

  const interval = repeatsCount || 1;

  if (repeats === 'monthly') {
    const monthsDiff =
      (now.getFullYear() - startPay.getFullYear()) * 12 +
      (now.getMonth() - startPay.getMonth());

    // If start date is in the future, return it
    if (monthsDiff < 0) return startPay;

    // Calculate how many intervals have passed
    const intervalsPassed = Math.ceil(monthsDiff / interval);
    const nextMonth = startPay.getMonth() + intervalsPassed * interval;

    const result = new Date(startPay);

    result.setMonth(nextMonth);

    // If the result is in the past (same month but day already passed), add one more interval
    if (result <= now) {
      result.setMonth(result.getMonth() + interval);
    }

    return result;
  }

  if (repeats === 'annually') {
    const yearsDiff = now.getFullYear() - startPay.getFullYear();

    // If start date is in the future, return it
    if (yearsDiff < 0) return startPay;

    // Calculate how many intervals have passed
    const intervalsPassed = Math.ceil(yearsDiff / interval);
    const nextYear = startPay.getFullYear() + intervalsPassed * interval;

    const result = new Date(startPay);

    result.setFullYear(nextYear);

    // If the result is in the past, add one more interval
    if (result <= now) {
      result.setFullYear(result.getFullYear() + interval);
    }

    return result;
  }

  return startPay;
}
