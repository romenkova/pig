export function formatCurrency(amount?: number, sign?: string | null) {
  const amountFormatted = new Intl.NumberFormat(
    Intl.DateTimeFormat().resolvedOptions().locale,
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  ).format(amount ?? 0);

  return `${amountFormatted} ${sign}`;
}
