import { sendToSubscriptions } from './send-to-subscriptions';
import { webpush } from './webpush';

jest.mock('./webpush', () => ({
  webpush: {
    sendNotification: jest.fn(),
  },
}));

const mockWebpush = webpush as jest.Mocked<typeof webpush>;

describe('sendToSubscriptions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should send notifications to all subscriptions', async () => {
    const subscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
      { endpoint: 'endpoint2', p256dh: 'key2', auth: 'auth2' },
    ];
    const payload = { title: 'Test', body: 'Message' };

    mockWebpush.sendNotification.mockResolvedValue({} as $IntentionalAny);

    const results = await sendToSubscriptions(subscriptions, payload);

    expect(results).toHaveLength(2);
    expect(mockWebpush.sendNotification).toHaveBeenCalledTimes(2);
  });

  it('should format subscription keys correctly', async () => {
    const subscriptions = [
      {
        endpoint: 'https://push.example.com',
        p256dh: 'p256dh-key',
        auth: 'auth-key',
      },
    ];
    const payload = { title: 'Title', body: 'Body' };

    mockWebpush.sendNotification.mockResolvedValue({} as $IntentionalAny);

    await sendToSubscriptions(subscriptions, payload);

    expect(mockWebpush.sendNotification).toHaveBeenCalledWith(
      {
        endpoint: 'https://push.example.com',
        keys: {
          p256dh: 'p256dh-key',
          auth: 'auth-key',
        },
      },
      expect.any(String)
    );
  });

  it('should include default icon in payload', async () => {
    const subscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
    ];
    const payload = { title: 'Title', body: 'Body' };

    mockWebpush.sendNotification.mockResolvedValue({} as $IntentionalAny);

    await sendToSubscriptions(subscriptions, payload);

    const callArg = mockWebpush.sendNotification.mock.calls[0][1];
    const parsedPayload = JSON.parse(callArg as string);

    expect(parsedPayload).toEqual({
      icon: '/icon-192x192.png',
      title: 'Title',
      body: 'Body',
    });
  });

  it('should allow custom icon in payload', async () => {
    const subscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
    ];
    const payload = { title: 'Title', body: 'Body', icon: '/custom-icon.png' };

    mockWebpush.sendNotification.mockResolvedValue({} as $IntentionalAny);

    await sendToSubscriptions(subscriptions, payload);

    const callArg = mockWebpush.sendNotification.mock.calls[0][1];
    const parsedPayload = JSON.parse(callArg as string);

    expect(parsedPayload.icon).toBe('/custom-icon.png');
  });

  it('should handle empty subscriptions array', async () => {
    const results = await sendToSubscriptions([], {
      title: 'Test',
      body: 'Message',
    });

    expect(results).toEqual([]);
    expect(mockWebpush.sendNotification).not.toHaveBeenCalled();
  });

  it('should return settled results with mixed success/failure', async () => {
    const subscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
      { endpoint: 'endpoint2', p256dh: 'key2', auth: 'auth2' },
      { endpoint: 'endpoint3', p256dh: 'key3', auth: 'auth3' },
    ];
    const payload = { title: 'Test', body: 'Message' };

    mockWebpush.sendNotification
      .mockResolvedValueOnce({} as $IntentionalAny)
      .mockRejectedValueOnce(new Error('Failed'))
      .mockResolvedValueOnce({} as $IntentionalAny);

    const results = await sendToSubscriptions(subscriptions, payload);

    expect(results).toHaveLength(3);
    expect(results[0].status).toBe('fulfilled');
    expect(results[1].status).toBe('rejected');
    expect(results[2].status).toBe('fulfilled');
  });

  it('should not throw when all notifications fail', async () => {
    const subscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
    ];
    const payload = { title: 'Test', body: 'Message' };

    mockWebpush.sendNotification.mockRejectedValue(new Error('Push failed'));

    const results = await sendToSubscriptions(subscriptions, payload);

    expect(results).toHaveLength(1);
    expect(results[0].status).toBe('rejected');
  });
});
