import { capitalize } from './capitalize';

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

export function getMonthSlugs() {
  const currentYear = new Date();
  const nextYear = new Date();
  nextYear.setFullYear(currentYear.getFullYear() + 1);

  const monthsThisYear = Array.from({ length: 12 }, (_, i) => {
    const date = currentYear;
    date.setDate(1);
    date.setMonth(i);
    return dateToSlug(date);
  });

  const monthsNextYear = Array.from({ length: 12 }, (_, i) => {
    const date = nextYear;
    date.setDate(1);
    date.setMonth(i);
    return dateToSlug(date);
  });

  return [...monthsThisYear, ...monthsNextYear];
}

export function validateMonthSlug(slug?: string) {
  if (!slug) return false;

  const [month, year] = slug.split('-');
  if (!months.includes(month)) return false;
  if (!year || year.length !== 2 || isNaN(Number(year))) return false;

  return true;
}

export function getCurrentMonthSlug() {
  const now = new Date();
  return dateToSlug(now);
}

export function dateToSlug(date: Date) {
  const month = date.toLocaleString('en-US', { month: 'long' }).toLowerCase();
  const year = date.toLocaleString('en-US', { year: '2-digit' });
  return `${month}-${year}`;
}

export function slugToDate(slug: string): Date | null {
  if (!validateMonthSlug(slug)) return null;

  const [month, year] = slug.split('-');

  if (!month || !year) return null;

  const monthIndex = months.findIndex((m) => month === m);
  if (monthIndex === -1) return null;

  const fullYear = 2000 + parseInt(year, 10);
  return new Date(fullYear, monthIndex, 1);
}

export function slugToDaysCount(slug: string) {
  if (!validateMonthSlug(slug)) return null;

  const [month, year] = slug.split('-');

  if (!month || !year) return null;

  const monthIndex = months.findIndex((m) => month === m);
  if (monthIndex === -1) return null;

  return new Date(+year, +monthIndex + 1, 0).getDate();
}

export function formatSlugToLabel(slug: string) {
  if (!validateMonthSlug(slug)) return null;

  const [mo, year] = slug.split('-');
  const label = capitalize(`${mo} ${year}`);
  return label;
}
