import { formatDate } from './format-date';

describe('formatDate', () => {
  it('should format date correctly for this year', () => {
    expect(formatDate(new Date('2025-01-01'))).toBe('January 1');
  });

  it('should format date correctly', () => {
    expect(formatDate(new Date('2030-01-01'))).toBe('January 1, 2030');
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
