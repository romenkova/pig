import { ZodError } from 'zod';
import { itemSchema } from './item-schema';

describe('itemSchema', () => {
  describe('valid items', () => {
    test.each([
      {
        name: 'Salary',
        description: 'Monthly pay',
        amount: 5000,
        type: 'income' as const,
        month: 'november-25',
        category: 'other' as const,
        atDay: 0,
        repeats: 'none',
        repeatsCount: 0,
        startPay: new Date().toString(),
      },
      {
        name: 'Rent',
        description: 'House rent',
        amount: 1200.5,
        type: 'expense' as const,
        month: 'october-24',
        category: 'utilities' as const,
        atDay: 0,
        repeats: 'monthly',
        repeatsCount: 12,
        startPay: new Date().toString(),
      },
      {
        name: 'Laptop',
        amount: 999,
        type: 'expense' as const,
        month: 'july-25',
        category: 'savings' as const,
        description: '',
        atDay: 0,
        repeats: 'none',
        repeatsCount: 0,
        startPay: new Date().toString(),
      },
    ])('should pass for valid input: %o', (input) => {
      expect(() => itemSchema.parse(input)).not.toThrow();
      expect(itemSchema.parse(input)).toBeDefined();
    });
  });

  describe('invalid items', () => {
    test.each([
      [
        {
          name: '',
          amount: 100,
          type: 'income',
          month: 'november-25',
          category: 'other',
          description: '',
          atDay: 0,
          repeats: 'none',
          repeatsCount: 0,
          startPay: new Date(),
        },
        /empty/i,
      ],
      [
        {
          name: 'Test',
          amount: -5,
          type: 'income',
          month: 'november-25',
          category: 'other',
          description: '',
          atDay: 0,
          repeats: 'none',
          repeatsCount: 0,
          startPay: new Date(),
        },
        /too small/i,
      ],
      [
        {
          name: 'Test',
          amount: 100,
          type: 'invalid' as const,
          month: 'november-25',
          category: 'other',
          description: '',
          atDay: 0,
          repeats: 'none',
          repeatsCount: -1,
          startPay: new Date(),
        },
        /invalid/i,
      ],
      [
        {
          name: 'Test',
          amount: 100,
          type: 'income',
          month: '',
          category: 'other',
          description: '',
          atDay: 0,
          repeats: 'none',
          repeatsCount: 0,
          startPay: new Date(),
        },
        /(empty|invalid)/i,
      ],
      [
        {
          name: 'Test',
          amount: 100,
          type: 'income',
          month: 'november-25',
          category: 'invalid' as const,
          description: '',
        },
        /invalid/i,
      ],
      [
        {
          name: undefined,
          amount: 100,
          type: 'income',
          month: 'november-25',
          category: 'other',
          description: '',
        },
        /(empty|invalid)/i,
      ],
    ])(
      'should throw ZodError for invalid input %o with error matching %s',
      (input, errorRegex) => {
        expect(() => itemSchema.parse(input)).toThrow(ZodError);
        const result = itemSchema.safeParse(input);
        expect(result.success).toBe(false);
        if (result.success === false) {
          expect(result.error.message).toMatch(errorRegex);
        }
      }
    );
  });
});
