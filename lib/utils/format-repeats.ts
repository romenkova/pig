export const formatRepeats = (repeats: string, count: number): string => {
  if (repeats === 'none') return '';

  const labels: Record<string, [string, string]> = {
    monthly: ['month', 'months'],
    annually: ['year', 'years'],
  };
  const label = labels[repeats];
  if (!label) return repeats;
  return count > 1 ? label[1] : label[0];
};
