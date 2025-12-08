import { mockDrizzle } from '@/test/mocks/mock-db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { getItems } from './get-many';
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

const mockItems = [{ id: 1, name: 'Test' }];
let mockOrderBy: jest.Mock;

describe('getItems', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockOrderBy = jest.fn().mockResolvedValue(mockItems);
    mockDrizzle.select.mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockReturnValue({
          orderBy: mockOrderBy,
        }),
      }),
    });
  });

  it('should succeed with valid month', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    const result = await getItems({ month: 'november-25' });
    expect(result).toEqual({ status: 'ok', data: mockItems });
    expect(mockGetServerUID).toHaveBeenCalledTimes(1);
  });

  it('should throw on authentication error', async () => {
    mockGetServerUID.mockRejectedValue(new UnauthorizedError());
    await expect(getItems({ month: 'november-25' })).rejects.toThrow(
      'Unauthorized'
    );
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
    const result = await getItems({ month: 'november-25' });
    expect(result).toEqual({ status: 'error', data: null });
  });
});
