import { z } from 'zod';

export function formatValidationErrors<TFieldType>(error: z.ZodError) {
  const errors = error.issues
    .filter((issue) => issue.path.length > 0)
    .map((issue) => {
      return {
        fieldName: issue.path[0] as keyof TFieldType,
        message: issue.message,
      };
    });

  return errors;
}
