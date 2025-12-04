export function formatDate(date: Date | null) {
  if (!(date instanceof Date)) return '';

  const now = new Date();
  const nowYear = now.getFullYear();

  return date.toLocaleDateString('en-US', {
    year: nowYear === date.getFullYear() ? undefined : 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
