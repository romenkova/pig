import { sendNotificationToUser } from './send-notification-to-user';
import { db } from '@/lib/db/db';
import { sendToSubscriptions } from '../send-to-subscriptions';

jest.mock('@/lib/db/db', () => ({
  db: {
    select: jest.fn(),
  },
}));

jest.mock('../send-to-subscriptions', () => ({
  sendToSubscriptions: jest.fn(),
}));

const mockDb = db as jest.Mocked<typeof db>;
const mockSendToSubscriptions = sendToSubscriptions as jest.MockedFunction<
  typeof sendToSubscriptions
>;

describe('sendNotificationToUser', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should send notification to specific user successfully', async () => {
    const userId = 'user-123';
    const mockSubscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
    ];
    const mockResults = [{ status: 'fulfilled', value: {} }];

    (mockDb.select as jest.Mock).mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue(mockSubscriptions),
      }),
    });
    mockSendToSubscriptions.mockResolvedValue(mockResults as $IntentionalAny);

    const result = await sendNotificationToUser(userId, 'User message');

    expect(result).toEqual({ status: 'ok', data: mockResults });
    expect(mockSendToSubscriptions).toHaveBeenCalledWith(mockSubscriptions, {
      title: 'Pig',
      body: 'User message',
    });
  });

  it('should return error status when db query fails', async () => {
    (mockDb.select as jest.Mock).mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockRejectedValue(new Error('DB error')),
      }),
    });

    const result = await sendNotificationToUser('user-123', 'Test message');

    expect(result).toEqual({ status: 'error' });
  });

  it('should handle user with no subscriptions', async () => {
    (mockDb.select as jest.Mock).mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue([]),
      }),
    });
    mockSendToSubscriptions.mockResolvedValue([]);

    const result = await sendNotificationToUser('user-123', 'Test message');

    expect(result).toEqual({ status: 'ok', data: [] });
    expect(mockSendToSubscriptions).toHaveBeenCalledWith([], {
      title: 'Pig',
      body: 'Test message',
    });
  });

  it('should handle user with multiple subscriptions', async () => {
    const userId = 'user-456';
    const mockSubscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
      { endpoint: 'endpoint2', p256dh: 'key2', auth: 'auth2' },
      { endpoint: 'endpoint3', p256dh: 'key3', auth: 'auth3' },
    ];
    const mockResults = [
      { status: 'fulfilled', value: {} },
      { status: 'fulfilled', value: {} },
      { status: 'fulfilled', value: {} },
    ];

    (mockDb.select as jest.Mock).mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue(mockSubscriptions),
      }),
    });
    mockSendToSubscriptions.mockResolvedValue(mockResults as $IntentionalAny);

    const result = await sendNotificationToUser(userId, 'Multi-device message');

    expect(result).toEqual({ status: 'ok', data: mockResults });
    expect(mockSendToSubscriptions).toHaveBeenCalledWith(mockSubscriptions, {
      title: 'Pig',
      body: 'Multi-device message',
    });
  });

  it('should return error status when sendToSubscriptions fails', async () => {
    const mockSubscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
    ];

    (mockDb.select as jest.Mock).mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue(mockSubscriptions),
      }),
    });
    mockSendToSubscriptions.mockRejectedValue(new Error('Send failed'));

    const result = await sendNotificationToUser('user-123', 'Test message');

    expect(result).toEqual({ status: 'error' });
  });
});
