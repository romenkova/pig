import { sendNotificationToAll } from './send-notification-to-all';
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

describe('sendNotificationToAll', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should send notification to all subscriptions successfully', async () => {
    const mockSubscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
      { endpoint: 'endpoint2', p256dh: 'key2', auth: 'auth2' },
    ];
    const mockResults = [
      { status: 'fulfilled', value: {} },
      { status: 'fulfilled', value: {} },
    ];

    (mockDb.select as jest.Mock).mockReturnValue({
      from: jest.fn().mockResolvedValue(mockSubscriptions),
    });
    mockSendToSubscriptions.mockResolvedValue(mockResults as $IntentionalAny);

    const result = await sendNotificationToAll('Test message');

    expect(result).toEqual({ status: 'ok', data: mockResults });
    expect(mockSendToSubscriptions).toHaveBeenCalledWith(mockSubscriptions, {
      title: 'Pig',
      body: 'Test message',
    });
  });

  it('should return error status when db query fails', async () => {
    (mockDb.select as jest.Mock).mockReturnValue({
      from: jest.fn().mockRejectedValue(new Error('DB error')),
    });

    const result = await sendNotificationToAll('Test message');

    expect(result).toEqual({ status: 'error' });
  });

  it('should return error status when sendToSubscriptions fails', async () => {
    const mockSubscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
    ];

    (mockDb.select as jest.Mock).mockReturnValue({
      from: jest.fn().mockResolvedValue(mockSubscriptions),
    });
    mockSendToSubscriptions.mockRejectedValue(new Error('Send failed'));

    const result = await sendNotificationToAll('Test message');

    expect(result).toEqual({ status: 'error' });
  });

  it('should handle empty subscriptions list', async () => {
    (mockDb.select as jest.Mock).mockReturnValue({
      from: jest.fn().mockResolvedValue([]),
    });
    mockSendToSubscriptions.mockResolvedValue([]);

    const result = await sendNotificationToAll('Test message');

    expect(result).toEqual({ status: 'ok', data: [] });
    expect(mockSendToSubscriptions).toHaveBeenCalledWith([], {
      title: 'Pig',
      body: 'Test message',
    });
  });
});
