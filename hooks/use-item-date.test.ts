import { useItemDate, UseItemDateParams } from './use-item-date';

describe('useItemDate', () => {
  describe('when repeats is "none"', () => {
    it('should return initial date', () => {
      const input: UseItemDateParams = {
        repeats: 'none',
        repeatsCount: 0,
        startPay: new Date('2025-01-01'),
      };
      expect(useItemDate(input)).toStrictEqual(new Date('2025-01-01'));
    });
  });

  describe('when repeats is "monthly"', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2025-06-15'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should return date in current month when interval matches', () => {
      const input: UseItemDateParams = {
        repeats: 'monthly',
        repeatsCount: 1,
        startPay: new Date('2025-01-10'),
      };
      expect(useItemDate(input)).toStrictEqual(new Date('2025-06-10'));
    });

    it('should cover month endings correctly', () => {
      jest.setSystemTime(new Date('2025-02-01'));
      const input: UseItemDateParams = {
        repeats: 'monthly',
        repeatsCount: 1,
        startPay: new Date('2025-01-31'),
      };
      expect(useItemDate(input)).toStrictEqual(new Date('2025-02-28'));
    });

    it('should return date when months diff is divisible by interval', () => {
      const input: UseItemDateParams = {
        repeats: 'monthly',
        repeatsCount: 2,
        startPay: new Date('2025-02-10'),
      };
      // Feb to Jun = 4 months, 4 % 2 === 0
      expect(useItemDate(input)).toStrictEqual(new Date('2025-06-10'));
    });

    it('should return null when months diff is not divisible by interval', () => {
      const input: UseItemDateParams = {
        repeats: 'monthly',
        repeatsCount: 2,
        startPay: new Date('2025-01-10'),
      };
      // Jan to Jun = 5 months, 5 % 2 !== 0
      expect(useItemDate(input)).toBeNull();
    });

    it('should return null when startPay is in the future', () => {
      const input: UseItemDateParams = {
        repeats: 'monthly',
        repeatsCount: 1,
        startPay: new Date('2025-07-10'),
      };
      expect(useItemDate(input)).toBeNull();
    });

    it('should default to interval of 1 when repeatsCount is 0', () => {
      const input: UseItemDateParams = {
        repeats: 'monthly',
        repeatsCount: 0,
        startPay: new Date('2025-01-10'),
      };
      expect(useItemDate(input)).toStrictEqual(new Date('2025-06-10'));
    });
  });

  describe('when repeats is "annually"', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2025-06-15'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should return date in current year when month matches and interval is valid', () => {
      const input: UseItemDateParams = {
        repeats: 'annually',
        repeatsCount: 1,
        startPay: new Date('2025-06-10'),
      };
      expect(useItemDate(input)).toStrictEqual(new Date('2025-06-10'));
    });

    it('should return null when month does not match', () => {
      const input: UseItemDateParams = {
        repeats: 'annually',
        repeatsCount: 1,
        startPay: new Date('2024-05-10'),
      };
      expect(useItemDate(input)).toBeNull();
    });

    it('should return date when years diff is divisible by interval', () => {
      const input: UseItemDateParams = {
        repeats: 'annually',
        repeatsCount: 2,
        startPay: new Date('2023-06-10'),
      };
      // 2023 to 2025 = 2 years, 2 % 2 === 0
      expect(useItemDate(input)).toStrictEqual(new Date('2025-06-10'));
    });

    it('should return null when years diff is not divisible by interval', () => {
      const input: UseItemDateParams = {
        repeats: 'annually',
        repeatsCount: 2,
        startPay: new Date('2024-06-10'),
      };
      // 2024 to 2025 = 1 year, 1 % 2 !== 0
      expect(useItemDate(input)).toBeNull();
    });

    it('should return null when startPay is in the future', () => {
      const input: UseItemDateParams = {
        repeats: 'annually',
        repeatsCount: 1,
        startPay: new Date('2026-06-10'),
      };
      expect(useItemDate(input)).toBeNull();
    });
  });

  describe('when repeats is an unknown value', () => {
    it('should return the startPay date as fallback', () => {
      const input: UseItemDateParams = {
        repeats: 'unknown' as UseItemDateParams['repeats'],
        repeatsCount: 1,
        startPay: new Date('2025-01-01'),
      };
      expect(useItemDate(input)).toStrictEqual(new Date('2025-01-01'));
    });
  });
});
