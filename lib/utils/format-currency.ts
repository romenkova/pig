export function formatCurrency(amount?: number, sign?: string | null) {
  if (typeof amount !== 'number') return '';

  const amountFormatted = new Intl.NumberFormat(
    // Intl.DateTimeFormat().resolvedOptions().locale,
    'en-US', // fix locale for stability
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  ).format(amount);

  if (!sign) return `${amountFormatted} $`;

  return `${amountFormatted} ${sign}`;
}
