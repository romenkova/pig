import { mockDrizzle } from '@/test/mocks/mock-db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { deleteItem } from './delete';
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

describe('deleteItem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockDrizzle.delete.mockReturnValue({
      where: jest.fn().mockResolvedValue({ status: 'ok' }),
    });
  });

  it('should succeed with valid id and call getServerUID', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    const result = await deleteItem(123);
    expect(result).toEqual({ status: 'ok' });
    expect(mockGetServerUID).toHaveBeenCalledTimes(1);
  });

  it('should return error on missing id', async () => {
    const result = await deleteItem(undefined as unknown as number); // Intentional falsy value
    expect(result).toEqual({ status: 'error' });
  });

  it('should throw on authentication error', async () => {
    mockGetServerUID.mockRejectedValue(new UnauthorizedError());
    await expect(deleteItem(123)).rejects.toThrow(UnauthorizedError);
  });

  it('should error on database error', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    mockDrizzle.delete.mockReturnValue({
      where: jest.fn().mockRejectedValue(new Error('DB Error')),
    });
    const result = await deleteItem(123);
    expect(result).toEqual({ status: 'error' });
  });
});
