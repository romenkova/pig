import { formatDate } from './format-date';

describe('formatDate', () => {
  it('should format date correctly for this year', () => {
    const currentYear = new Date().getFullYear();
    expect(formatDate(new Date(`${currentYear}-01-01`))).toBe('Jan 1');
  });

  it('should format date correctly', () => {
    expect(formatDate(new Date('2030-01-01'))).toBe('Jan 1, 2030');
  });

  it('should return an empty string for empty input', () => {
    expect(formatDate(null as $IntentionalAny)).toBe('');
    expect(formatDate(undefined as $IntentionalAny)).toBe('');
  });

  it('should return an empty string for incorrect input', () => {
    expect(formatDate('' as $IntentionalAny)).toBe('');
    expect(formatDate(NaN as $IntentionalAny)).toBe('');
    expect(formatDate({} as $IntentionalAny)).toBe('');
    expect(formatDate([] as $IntentionalAny)).toBe('');
  });
});
