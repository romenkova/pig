import { ItemSelect } from '@/lib/db/types';

export type UseItemDateParams = Pick<
  ItemSelect,
  'repeats' | 'repeatsCount' | 'startPay'
> & { currentDate?: Date };

export function useNextPayment({
  repeats,
  repeatsCount,
  startPay,
  currentDate = new Date(),
}: UseItemDateParams): Date | null {
  if (!startPay) return null;
  if (repeats === 'none') return null;

  const interval = repeatsCount || 1;

  if (repeats === 'monthly') {
    const monthsDiff =
      (currentDate.getFullYear() - startPay.getFullYear()) * 12 +
      (currentDate.getMonth() - startPay.getMonth());

    // If start date is in the future, return it
    if (monthsDiff < 0) return startPay;

    // Calculate how many intervals have passed
    const intervalsPassed = Math.ceil(monthsDiff / interval);
    const nextMonth = startPay.getMonth() + intervalsPassed * interval;

    const result = new Date(startPay);

    result.setMonth(nextMonth);

    // Handle month-end edge cases (e.g., 31st in a 30-day month)
    const expectedMonth = nextMonth % 12;
    if (result.getMonth() !== expectedMonth) {
      result.setDate(0); // Sets to last day of the intended month
    }

    if (result <= currentDate) {
      const newMonth = result.getMonth() + interval;
      result.setMonth(newMonth);

      // Handle month-end edge cases again after adding interval
      const newExpectedMonth = newMonth % 12;
      if (result.getMonth() !== newExpectedMonth) {
        result.setDate(0);
      }
    }

    return result;
  }

  if (repeats === 'annually') {
    const yearsDiff = currentDate.getFullYear() - startPay.getFullYear();

    // If start date is in the future, return it
    if (yearsDiff < 0) return startPay;

    // Calculate how many intervals have passed
    const intervalsPassed = Math.ceil(yearsDiff / interval);
    const nextYear = startPay.getFullYear() + intervalsPassed * interval;

    const result = new Date(startPay);

    result.setFullYear(nextYear);

    // If the result is in the past, add one more interval
    if (result <= currentDate) {
      result.setFullYear(result.getFullYear() + interval);
    }

    return result;
  }

  return startPay;
}
