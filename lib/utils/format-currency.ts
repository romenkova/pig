export function formatCurrency(amount?: number) {
  const amountFormatted = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
  }).format(amount ?? 0);

  return amountFormatted;
}
