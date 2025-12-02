import { mockDrizzle } from '@/lib/test/mock-db';
import { getServerUID } from '@/lib/auth/get-server-uid';

import { getSubscription } from './get-one';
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

const mockSubscription = { id: 123, name: 'Netflix' };

describe('getSubscription', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockDrizzle.select.mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue([mockSubscription]),
      }),
    });
  });

  it('should succeed with valid id', async () => {
    mockGetServerUID.mockResolvedValue('user-123');

    const result = await getSubscription(123);
    expect(result).toEqual({ status: 'ok', data: mockSubscription });
    expect(mockGetServerUID).toHaveBeenCalledTimes(1);
  });

  it('should return error on invalid id', async () => {
    const result = await getSubscription(null);
    expect(result).toEqual({ status: 'error', data: null });
  });

  it('should throw on authentication error', async () => {
    mockGetServerUID.mockRejectedValue(new UnauthorizedError());

    await expect(getSubscription(123)).rejects.toThrow(UnauthorizedError);
  });

  it('should return error on database error', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    mockDrizzle.select.mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockRejectedValue(new Error('DB Error')),
      }),
    });

    const result = await getSubscription(123);
    expect(result).toEqual({ status: 'error', data: null });
  });
});
