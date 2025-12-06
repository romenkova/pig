import { mockDrizzle } from '@/test/mocks/mock-db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { updateItem, UpdateItemInput } from './update';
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
const validInput: UpdateItemInput = {
  name: 'Updated Salary',
  description: 'Updated desc',
  amount: 6000,
  type: 'income',
  month: '2024-02',
  category: 'other',
};

describe('updateItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockDrizzle.update.mockReturnValue({
      set: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue({ status: 'ok' }),
      }),
    });
  });

  it('should succeed with valid id and data', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    const result = await updateItem(123, validInput);
    expect(result).toEqual({ status: 'ok' });
    expect(mockGetServerUID).toHaveBeenCalledTimes(1);
  });

  it('should error with invalid id', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    const result = await updateItem(undefined as $IntentionalAny, validInput);
    expect(result).toEqual({ status: 'error' });
    expect(mockGetServerUID).toHaveBeenCalledTimes(0);
  });

  it('should throw a ZodError on invalid schema data', async () => {
    const invalidInput = { amount: 'string' } as unknown as UpdateItemInput; // Intentionally invalid schema data

    await expect(updateItem(123, invalidInput)).rejects.toThrow(ZodError);
  });

  it('should throw on authentication error', async () => {
    mockGetServerUID.mockRejectedValue(new UnauthorizedError());
    await expect(updateItem(123, validInput)).rejects.toThrow(
      UnauthorizedError
    );
  });

  it('should error on database error', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    mockDrizzle.update.mockReturnValue({
      set: jest.fn().mockReturnValue({
        where: jest.fn().mockRejectedValue(new Error('DB Error')),
      }),
    });
    const result = await updateItem(123, validInput);
    expect(result).toEqual({ status: 'error' });
  });
});
