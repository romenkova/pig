export function formatCurrency(amount?: number, sign?: string | null) {
  if (typeof amount !== 'number') return '';

  const amountFormatted = new Intl.NumberFormat(
    // Intl.DateTimeFormat().resolvedOptions().locale,
    'ru-RU' // fix locale for stability
  ).format(amount);

  if (!sign) return `${amountFormatted} $`;

  return `${amountFormatted} ${sign}`;
}
