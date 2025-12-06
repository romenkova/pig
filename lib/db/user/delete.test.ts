import { mockDrizzle } from '@/test/mocks/mock-db';
import { deleteUser } from './delete';

jest.mock('@/lib/db/db', () => ({
  db: mockDrizzle,
}));

describe('deleteUser', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockDrizzle.delete.mockReturnValue({
      where: jest.fn().mockResolvedValue({ status: 'ok' }),
    });
  });

  it('should succeed with valid id', async () => {
    const result = await deleteUser('123');
    expect(result).toEqual({ status: 'ok' });
  });

  it('should error with invalid id', async () => {
    const result = await deleteUser(undefined as $IntentionalAny);
    expect(result).toEqual({ status: 'error' });
  });

  it('should throw on database error', async () => {
    mockDrizzle.delete.mockReturnValue({
      where: jest.fn().mockRejectedValue(new Error('DB Error')),
    });

    const result = await deleteUser('123');
    expect(result).toEqual({ status: 'error' });
  });
});
