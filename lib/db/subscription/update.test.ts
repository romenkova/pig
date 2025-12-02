import { mockDrizzle } from '@/lib/test/mock-db';
import { getServerUID } from '@/lib/auth/get-server-uid';

import { updateSubscription, UpdateSubscriptionInput } from './update';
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

const validInput: UpdateSubscriptionInput = {
  name: 'Updated Netflix',
  description: 'Updated desc',

  amount: 1800,
  category: 'entertainment',
  everyDays: 30,
};

describe('updateSubscription', () => {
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

    const result = await updateSubscription(123, validInput);
    expect(result).toEqual({ status: 'ok' });
    expect(mockGetServerUID).toHaveBeenCalledTimes(1);
  });

  it('should error with invalid id', async () => {
    mockGetServerUID.mockResolvedValue('user-123');

    const result = await updateSubscription(
      undefined as $IntentionalAny,
      validInput
    );
    expect(result).toEqual({ status: 'error' });
    expect(mockGetServerUID).toHaveBeenCalledTimes(0);
  });

  it('should throw a ZodError on invalid schema data', async () => {
    const invalidInput = {
      amount: 'string',
    } as unknown as UpdateSubscriptionInput; // Intentionally invalid schema data

    await expect(updateSubscription(123, invalidInput)).rejects.toThrow(
      ZodError
    );
  });

  it('should throw on authentication error', async () => {
    mockGetServerUID.mockRejectedValue(new UnauthorizedError());

    await expect(updateSubscription(123, validInput)).rejects.toThrow(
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

    const result = await updateSubscription(123, validInput);
    expect(result).toEqual({ status: 'error' });
  });
});
