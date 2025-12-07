import { subscribeUser } from './subscribe';
import { db } from '@/lib/db/db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { UnauthorizedError } from '@/types/errors';

jest.mock('@/lib/db/db', () => ({
  db: {
    insert: jest.fn(),
  },
}));

jest.mock('@/lib/auth/get-server-uid', () => ({
  getServerUID: jest.fn(),
}));

const mockDb = db as jest.Mocked<typeof db>;
const mockGetServerUID = getServerUID as jest.MockedFunction<
  typeof getServerUID
>;

describe('subscribeUser', () => {
  const mockSubscription = {
    endpoint: 'https://push.example.com/endpoint',
    keys: {
      p256dh: 'test-p256dh-key',
      auth: 'test-auth-key',
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should subscribe user successfully', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    (mockDb.insert as jest.Mock).mockReturnValue({
      values: jest.fn().mockReturnValue({
        onConflictDoUpdate: jest.fn().mockResolvedValue({}),
      }),
    });

    const result = await subscribeUser(mockSubscription);

    expect(result).toEqual({ status: 'ok' });
    expect(mockGetServerUID).toHaveBeenCalled();
  });

  it('should rethrow UnauthorizedError', async () => {
    mockGetServerUID.mockRejectedValue(new UnauthorizedError());

    await expect(subscribeUser(mockSubscription)).rejects.toThrow(
      UnauthorizedError
    );
  });

  it('should return error status for db insert errors', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    (mockDb.insert as jest.Mock).mockReturnValue({
      values: jest.fn().mockReturnValue({
        onConflictDoUpdate: jest
          .fn()
          .mockRejectedValue(new Error('DB insert error')),
      }),
    });

    const result = await subscribeUser(mockSubscription);

    expect(result).toEqual({ status: 'error' });
  });

  it('should return error status for generic errors', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    (mockDb.insert as jest.Mock).mockReturnValue({
      values: jest.fn().mockReturnValue({
        onConflictDoUpdate: jest
          .fn()
          .mockRejectedValue(new Error('Unknown error')),
      }),
    });

    const result = await subscribeUser(mockSubscription);

    expect(result).toEqual({ status: 'error' });
  });

  it('should handle conflict and update existing subscription', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    const mockOnConflictDoUpdate = jest.fn().mockResolvedValue({});
    const mockValues = jest.fn().mockReturnValue({
      onConflictDoUpdate: mockOnConflictDoUpdate,
    });
    (mockDb.insert as jest.Mock).mockReturnValue({
      values: mockValues,
    });

    const result = await subscribeUser(mockSubscription);

    expect(result).toEqual({ status: 'ok' });
    expect(mockValues).toHaveBeenCalledWith({
      userId: 'user-123',
      endpoint: mockSubscription.endpoint,
      p256dh: mockSubscription.keys.p256dh,
      auth: mockSubscription.keys.auth,
    });
  });
});
