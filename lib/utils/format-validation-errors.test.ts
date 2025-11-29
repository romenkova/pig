import z from 'zod';
import { formatValidationErrors } from './format-validation-errors';

describe('formatValidationErrors', () => {
  const testSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.email('Invalid email'),
    age: z.number().min(18, 'Must be at least 18'),
  });

  it('should format validation error correctly', async () => {
    const { success, error } = testSchema.safeParse({
      name: '',
      email: 'invalid',
      age: 16,
    });
    expect(success).toBe(false);
    const formattedErrors = formatValidationErrors<typeof testSchema.shape>(
      error!
    );

    expect(formattedErrors).toEqual([
      { fieldName: 'name', message: 'Name is required' },
      { fieldName: 'email', message: 'Invalid email' },
      { fieldName: 'age', message: 'Must be at least 18' },
    ]);
  });

  it('should handle issues without path', async () => {
    const customIssue = {
      code: 'custom',
      path: [],
      message: 'No path error',
    };

    const mixedError = new z.ZodError([customIssue] as $IntentionalAny);

    const formattedErrors =
      formatValidationErrors<typeof testSchema.shape>(mixedError);

    expect(formattedErrors).toEqual([]);
  });

  it('should return empty array for ZodError with no issues', () => {
    const zodError = new z.ZodError([]);
    const formattedErrors = formatValidationErrors<object>(zodError);
    expect(formattedErrors).toEqual([]);
  });
});
