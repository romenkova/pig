type GetNextPaymentParams = {
  repeats: string | null;
  repeatsCount: number | null;
  startPay: Date | null;
  currentDate?: Date;
};

export function getNextPayment({
  repeats,
  repeatsCount,
  startPay,
  currentDate = new Date(),
}: GetNextPaymentParams): Date | null {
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

export function isPaymentInMonth(
  nextPayment: Date | null,
  monthSlug: string
): boolean {
  if (!nextPayment) return false;

  const months = [
    'january',
    'february',
    'march',
    'april',
    'may',
    'june',
    'july',
    'august',
    'september',
    'october',
    'november',
    'december',
  ];

  const [monthName, yearStr] = monthSlug.split('-');
  if (!monthName || !yearStr) return false;

  const monthIndex = months.findIndex((m) => m === monthName);
  if (monthIndex === -1) return false;

  const year = 2000 + parseInt(yearStr, 10);

  return (
    nextPayment.getMonth() === monthIndex && nextPayment.getFullYear() === year
  );
}
