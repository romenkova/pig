// features/user/actions/confirm-otp/schema.test.ts

import { confirmOtpSchema } from './schema';
import { ZodError } from 'zod';

const validData = {
  email: 'test@example.com',
  otp: '123456',
};

describe('confirmOtpSchema', () => {
  describe('valid data', () => {
    it('should pass with valid email and otp', () => {
      expect(() => confirmOtpSchema.parse(validData)).not.toThrow();
    });

    it('should pass with optional anonUID', () => {
      expect(() =>
        confirmOtpSchema.parse({ ...validData, anonUID: 'user-123' })
      ).not.toThrow();
    });

    it('should pass without anonUID', () => {
      expect(() =>
        confirmOtpSchema.parse({ email: 'test@example.com', otp: '123456' })
      ).not.toThrow();
    });
  });

  describe('email validation', () => {
    it('should fail on missing email', () => {
      expect(() => confirmOtpSchema.parse({ otp: '123456' })).toThrow(ZodError);
    });

    it('should fail on invalid email format', () => {
      expect(() =>
        confirmOtpSchema.parse({ ...validData, email: 'invalid' })
      ).toThrow(ZodError);
    });

    it('should fail on empty email', () => {
      expect(() => confirmOtpSchema.parse({ ...validData, email: '' })).toThrow(
        ZodError
      );
    });
  });

  describe('otp validation', () => {
    it('should fail on missing otp', () => {
      expect(() =>
        confirmOtpSchema.parse({ email: 'test@example.com' })
      ).toThrow(ZodError);
    });

    it('should fail on otp shorter than 6 characters', () => {
      expect(() =>
        confirmOtpSchema.parse({ ...validData, otp: '12345' })
      ).toThrow(ZodError);
    });

    it('should fail on otp longer than 6 characters', () => {
      expect(() =>
        confirmOtpSchema.parse({ ...validData, otp: '1234567' })
      ).toThrow(ZodError);
    });

    it('should fail on empty otp', () => {
      expect(() => confirmOtpSchema.parse({ ...validData, otp: '' })).toThrow(
        ZodError
      );
    });

    it('should pass with non-numeric 6-char otp', () => {
      expect(() =>
        confirmOtpSchema.parse({ ...validData, otp: 'abcdef' })
      ).not.toThrow();
    });
  });

  describe('anonUID validation', () => {
    it('should pass with empty string anonUID', () => {
      expect(() =>
        confirmOtpSchema.parse({ ...validData, anonUID: '' })
      ).not.toThrow();
    });

    it('should fail on non-string anonUID', () => {
      expect(() =>
        confirmOtpSchema.parse({ ...validData, anonUID: 123 })
      ).toThrow(ZodError);
    });
  });
});
