// features/user/actions/send-otp/schema.test.ts

import { sendOtpSchema } from './schema';
import { ZodError } from 'zod';

describe('sendOtpSchema', () => {
  describe('valid data', () => {
    it('should pass with valid email', () => {
      expect(() =>
        sendOtpSchema.parse({ email: 'test@example.com' })
      ).not.toThrow();
    });

    test.each([
      ['test@example.com'],
      ['user@domain.org'],
      ['name.surname@company.co.uk'],
      ['user+tag@gmail.com'],
    ])('should pass with valid email: %s', (email) => {
      expect(() => sendOtpSchema.parse({ email })).not.toThrow();
    });
  });

  describe('email validation', () => {
    it('should fail on missing email', () => {
      expect(() => sendOtpSchema.parse({})).toThrow(ZodError);
    });

    it('should fail on empty email', () => {
      expect(() => sendOtpSchema.parse({ email: '' })).toThrow(ZodError);
    });

    it('should fail on invalid email format', () => {
      expect(() => sendOtpSchema.parse({ email: 'invalid' })).toThrow(ZodError);
      expect(() => sendOtpSchema.parse({ email: 'no-at-sign.com' })).toThrow(
        ZodError
      );
      expect(() => sendOtpSchema.parse({ email: '@nodomain.com' })).toThrow(
        ZodError
      );
      expect(() => sendOtpSchema.parse({ email: 'user@' })).toThrow(ZodError);
    });

    it('should fail on non-string email', () => {
      expect(() => sendOtpSchema.parse({ email: 123 })).toThrow(ZodError);
      expect(() => sendOtpSchema.parse({ email: null })).toThrow(ZodError);
    });

    it('should return correct error message', () => {
      const result = sendOtpSchema.safeParse({ email: 'invalid' });

      expect(result.success).toBe(false);
      expect(result.error?.issues[0]).toMatchObject({
        path: ['email'],
        message: 'Wrong email',
      });
    });
  });
});
