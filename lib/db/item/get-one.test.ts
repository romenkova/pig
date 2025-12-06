import { mockDrizzle } from '@/test/mocks/mock-db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { getItem } from './get-one';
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
const mockItem = { id: 123, name: 'Test' };

describe('getItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockDrizzle.select.mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue([mockItem]),
      }),
    });
  });

  it('should succeed with valid id', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    const result = await getItem(123);
    expect(result).toEqual({ status: 'ok', data: mockItem });
    expect(mockGetServerUID).toHaveBeenCalledTimes(1);
  });

  it('should return error on invalid id', async () => {
    const result = await getItem(null);
    expect(result).toEqual({ status: 'error', data: null });
  });

  it('should throw on authentication error', async () => {
    mockGetServerUID.mockRejectedValue(new UnauthorizedError());
    await expect(getItem(123)).rejects.toThrow(UnauthorizedError);
  });

  it('should return error on database error', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    mockDrizzle.select.mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockRejectedValue(new Error('DB Error')),
      }),
    });
    const result = await getItem(123);
    expect(result).toEqual({ status: 'error', data: null });
  });
});
