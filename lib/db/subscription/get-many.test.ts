import { mockDrizzle } from '@/lib/test/mock-db';
import { getServerUID } from '@/lib/auth/get-server-uid';

import { getSubscriptions } from './get-many';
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

const mockSubscriptions = [{ id: 1, name: 'Netflix' }];
let mockOrderBy: jest.Mock;

describe('getSubscriptions', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockOrderBy = jest.fn().mockResolvedValue(mockSubscriptions);
    mockDrizzle.select.mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockReturnValue({
          orderBy: mockOrderBy,
        }),
      }),
    });
  });

  it('should succeed with valid category', async () => {
    mockGetServerUID.mockResolvedValue('user-123');

    const result = await getSubscriptions({ category: 'entertainment' });
    expect(result).toEqual({ status: 'ok', data: mockSubscriptions });
    expect(mockGetServerUID).toHaveBeenCalledTimes(1);
  });

  it('should throw on authentication error', async () => {
    mockGetServerUID.mockRejectedValue(new UnauthorizedError());

    await expect(
      getSubscriptions({ category: 'entertainment' })
    ).rejects.toThrow('Unauthorized');
  });

  it('should return error on database error', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    const mockWhere = jest.fn().mockReturnValue({
      orderBy: jest.fn().mockRejectedValue(new Error('DB Error')),
    });
    mockDrizzle.select.mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: mockWhere,
      }),
    });

    const result = await getSubscriptions({ category: 'entertainment' });
    expect(result).toEqual({ status: 'error', data: null });
  });
});
