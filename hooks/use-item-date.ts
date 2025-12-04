import { ItemSelect } from '@/lib/db/types';

export type UseItemDateParams = Pick<
  ItemSelect,
  'repeats' | 'repeatsCount' | 'startPay'
>;

export function useItemDate({
  repeats,
  repeatsCount,
  startPay,
}: UseItemDateParams): Date | null {
  if (!startPay) return null;
  if (repeats === 'none') return startPay;

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const interval = repeatsCount || 1;

  if (repeats === 'monthly') {
    const monthsDiff =
      (currentYear - startPay.getFullYear()) * 12 +
      (currentMonth - startPay.getMonth());

    if (monthsDiff < 0 || monthsDiff % interval !== 0) return null;

    const result = new Date(startPay);
    result.setFullYear(currentYear, currentMonth);

    // Handle month-end edge cases (e.g., 31st in a 30-day month)
    // If the day overflowed to the next month, clamp to last day of current month
    if (result.getMonth() !== currentMonth) {
      result.setDate(0);
    }

    return result;
  }

  if (repeats === 'annually') {
    const yearsDiff = currentYear - startPay.getFullYear();

    if (yearsDiff < 0 || yearsDiff % interval !== 0) return null;

    if (startPay.getMonth() !== currentMonth) return null;

    const result = new Date(startPay);
    result.setFullYear(currentYear);
    return result;
  }

  return startPay;
}
