import { mockDrizzle } from '@/lib/test/mock-db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { createItem, CreateItemInput } from './create';
import { ZodError } from 'zod';
import { UnauthorizedError } from '@/types/errors';

jest.mock('@/lib/db/db', () => ({
  db: mockDrizzle,
}));

jest.mock('@/lib/auth/get-server-uid', () => ({
  getServerUID: jest.fn(),
}));

const mockGetServerUID = getServerUID as jest.MockedFunction<
  typeof getServerUID
>;

const validInput: CreateItemInput = {
  name: 'Salary',
  description: 'Monthly pay',
  amount: 5000,
  type: 'income' as const,
  month: '2024-01',
  category: 'other' as const,
  atDay: 0,
  repeats: 'none',
  repeatsCount: 0,
  startPay: new Date(),
};

describe('createItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockDrizzle.insert.mockReturnValue({
      values: jest.fn().mockResolvedValue({ status: 'ok' }),
    });
  });

  it('should succeed with valid data and call getServerUID', async () => {
    mockGetServerUID.mockResolvedValue('user-123');

    const result = await createItem(validInput);

    expect(result).toEqual({ status: 'ok' });
    expect(mockGetServerUID).toHaveBeenCalledTimes(1);
  });

  it('should throw a ZodError on invalid schema data', async () => {
    const invalidInput = { name: '' } as CreateItemInput; // Intentional type assertion for testing

    await expect(createItem(invalidInput)).rejects.toThrow(ZodError);
  });

  it('should throw on authentication error', async () => {
    mockGetServerUID.mockRejectedValue(new UnauthorizedError());

    await expect(createItem(validInput)).rejects.toThrow(UnauthorizedError);
  });

  it('should error on database error', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    mockDrizzle.insert.mockReturnValue({
      values: jest.fn().mockRejectedValue(new Error('DB Error')),
    });

    const result = await createItem(validInput);
    expect(result).toEqual({ status: 'error' });
  });
});
