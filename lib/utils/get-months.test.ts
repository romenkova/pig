import {
  getMonthSlugs,
  getCurrentMonthSlug,
  dateToSlug,
  slugToDaysCount,
  formatSlugToLabel,
} from './get-months';

describe('dateToSlug', () => {
  it('should convert date to slug format', () => {
    const date = new Date(2024, 0, 15); // January 15, 2024
    expect(dateToSlug(date)).toBe('january-24');
  });

  it('should handle different months', () => {
    expect(dateToSlug(new Date(2024, 5, 1))).toBe('june-24');
    expect(dateToSlug(new Date(2024, 11, 25))).toBe('december-24');
  });

  it('should handle year rollover', () => {
    expect(dateToSlug(new Date(2025, 0, 1))).toBe('january-25');
  });
});

describe('getCurrentMonthSlug', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should return current month slug', () => {
    jest.setSystemTime(new Date(2024, 6, 15)); // July 15, 2024
    expect(getCurrentMonthSlug()).toBe('july-24');
  });

  it('should handle year boundary', () => {
    jest.setSystemTime(new Date(2025, 0, 1)); // January 1, 2025
    expect(getCurrentMonthSlug()).toBe('january-25');
  });
});

describe('getMonthSlugs', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should return 24 months (current year + next year)', () => {
    jest.setSystemTime(new Date(2024, 0, 15));
    const slugs = getMonthSlugs();
    expect(slugs).toHaveLength(24);
  });

  it('should start with January of current year', () => {
    jest.setSystemTime(new Date(2024, 6, 15));
    const slugs = getMonthSlugs();
    expect(slugs[0]).toBe('january-24');
  });

  it('should end with December of next year', () => {
    jest.setSystemTime(new Date(2024, 6, 15));
    const slugs = getMonthSlugs();
    expect(slugs[23]).toBe('december-25');
  });

  it('should contain all months in order for current year', () => {
    jest.setSystemTime(new Date(2024, 0, 1));
    const slugs = getMonthSlugs();

    const expectedCurrentYear = [
      'january-24',
      'february-24',
      'march-24',
      'april-24',
      'may-24',
      'june-24',
      'july-24',
      'august-24',
      'september-24',
      'october-24',
      'november-24',
      'december-24',
    ];

    expect(slugs.slice(0, 12)).toEqual(expectedCurrentYear);
  });

  it('should contain all months in order for next year', () => {
    jest.setSystemTime(new Date(2024, 0, 1));
    const slugs = getMonthSlugs();

    const expectedNextYear = [
      'january-25',
      'february-25',
      'march-25',
      'april-25',
      'may-25',
      'june-25',
      'july-25',
      'august-25',
      'september-25',
      'october-25',
      'november-25',
      'december-25',
    ];

    expect(slugs.slice(12, 24)).toEqual(expectedNextYear);
  });
});

describe('slugToDaysCount', () => {
  it('should return correct days for 31-day months', () => {
    expect(slugToDaysCount('january-24')).toBe(31);
    expect(slugToDaysCount('march-24')).toBe(31);
    expect(slugToDaysCount('july-24')).toBe(31);
  });

  it('should return correct days for 30-day months', () => {
    expect(slugToDaysCount('april-24')).toBe(30);
    expect(slugToDaysCount('june-24')).toBe(30);
    expect(slugToDaysCount('september-24')).toBe(30);
  });

  it('should return 29 for February in leap year', () => {
    expect(slugToDaysCount('february-24')).toBe(29); // 2024 is leap year
  });

  it('should return 28 for February in non-leap year', () => {
    expect(slugToDaysCount('february-23')).toBe(28);
  });

  it('should return null for invalid month', () => {
    expect(slugToDaysCount('invalid-24')).toBeNull();
    expect(slugToDaysCount('notamonth-24')).toBeNull();
  });

  it('should return null for malformed slug', () => {
    expect(slugToDaysCount('')).toBeNull();
    expect(slugToDaysCount('january')).toBeNull();
  });
});

describe('formatSlugToLabel', () => {
  it('should capitalize month and include year', () => {
    expect(formatSlugToLabel('january-24')).toBe('January 24');
    expect(formatSlugToLabel('december-25')).toBe('December 25');
  });

  it('should handle all months', () => {
    expect(formatSlugToLabel('february-24')).toBe('February 24');
    expect(formatSlugToLabel('march-24')).toBe('March 24');
    expect(formatSlugToLabel('september-24')).toBe('September 24');
  });
});
