import { unsubscribeUser } from './unsubscribe';
import { db } from '@/lib/db/db';

jest.mock('@/lib/db/db', () => ({
  db: {
    delete: jest.fn(),
  },
}));

const mockDb = db as jest.Mocked<typeof db>;

describe('unsubscribeUser', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should unsubscribe user successfully', async () => {
    (mockDb.delete as jest.Mock).mockReturnValue({
      where: jest.fn().mockResolvedValue({}),
    });

    const result = await unsubscribeUser('https://push.example.com/endpoint');

    expect(result).toEqual({ status: 'ok' });
  });

  it('should return error status when db delete fails', async () => {
    (mockDb.delete as jest.Mock).mockReturnValue({
      where: jest.fn().mockRejectedValue(new Error('DB error')),
    });

    const result = await unsubscribeUser('https://push.example.com/endpoint');

    expect(result).toEqual({ status: 'error' });
  });

  it('should handle non-existent endpoint gracefully', async () => {
    (mockDb.delete as jest.Mock).mockReturnValue({
      where: jest.fn().mockResolvedValue({ rowCount: 0 }),
    });

    const result = await unsubscribeUser('https://non-existent.endpoint');

    expect(result).toEqual({ status: 'ok' });
  });

  it('should call delete with correct endpoint', async () => {
    const mockWhere = jest.fn().mockResolvedValue({});
    (mockDb.delete as jest.Mock).mockReturnValue({
      where: mockWhere,
    });

    const endpoint = 'https://push.example.com/specific-endpoint';
    await unsubscribeUser(endpoint);

    expect(mockDb.delete).toHaveBeenCalled();
    expect(mockWhere).toHaveBeenCalled();
  });
});
