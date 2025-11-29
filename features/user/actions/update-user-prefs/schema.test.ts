// features/user/actions/update-user-prefs/schema.test.ts

import { updateUserPrefsSchema } from './schema';

describe('updateUserPrefsSchema', () => {
  describe('valid data', () => {
    it('should pass with single character', () => {
      expect(() =>
        updateUserPrefsSchema.parse({ currencyLabel: '$' })
      ).not.toThrow();
    });

    it('should pass with multiple characters', () => {
      expect(() =>
        updateUserPrefsSchema.parse({ currencyLabel: 'USD' })
      ).not.toThrow();
      expect(() =>
        updateUserPrefsSchema.parse({ currencyLabel: '€' })
      ).not.toThrow();
      expect(() =>
        updateUserPrefsSchema.parse({ currencyLabel: 'R$' })
      ).not.toThrow();
    });

    it('should pass with max length (10 characters)', () => {
      expect(() =>
        updateUserPrefsSchema.parse({ currencyLabel: '1234567890' })
      ).not.toThrow();
    });
  });

  describe('currencyLabel validation', () => {
    it('should fail on missing currencyLabel', () => {
      const result = updateUserPrefsSchema.safeParse({});

      expect(result.success).toBe(false);
    });

    it('should fail on empty string with correct message', () => {
      const result = updateUserPrefsSchema.safeParse({ currencyLabel: '' });

      expect(result.success).toBe(false);
      expect(result.error?.issues[0]).toMatchObject({
        path: ['currencyLabel'],
        message: 'Currency label cannot be empty.',
      });
    });

    it('should fail on exceeding max length with correct message', () => {
      const result = updateUserPrefsSchema.safeParse({
        currencyLabel: '12345678901',
      });

      expect(result.success).toBe(false);
      expect(result.error?.issues[0]).toMatchObject({
        path: ['currencyLabel'],
        message: 'Currency label is too long (max 10 characters).',
      });
    });

    it('should fail on non-string type', () => {
      const result = updateUserPrefsSchema.safeParse({ currencyLabel: 123 });

      expect(result.success).toBe(false);
      expect(result.error?.issues[0]).toMatchObject({
        message: 'Invalid value',
      });
    });

    it('should fail on null', () => {
      const result = updateUserPrefsSchema.safeParse({ currencyLabel: null });

      expect(result.success).toBe(false);
    });
  });
});
