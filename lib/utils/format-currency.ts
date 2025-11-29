export function formatCurrency(amount?: number, sign?: string | null) {
  if (typeof amount !== 'number') return '';

  const amountFormatted = new Intl.NumberFormat(
    Intl.DateTimeFormat().resolvedOptions().locale,
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  ).format(amount ?? 0);

  if (!sign) return amountFormatted;

  return `${amountFormatted} ${sign}`;
}
