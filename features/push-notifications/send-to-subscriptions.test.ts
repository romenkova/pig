import { sendToSubscriptions } from './send-to-subscriptions';

const mockSendNotification = jest.fn();

jest.mock('./webpush', () => ({
  getWebPush: () => ({
    sendNotification: mockSendNotification,
  }),
}));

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

    mockSendNotification.mockResolvedValue({} as $IntentionalAny);

    const results = await sendToSubscriptions(subscriptions, payload);

    expect(results).toHaveLength(2);

    expect(mockSendNotification).toHaveBeenCalledTimes(2);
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

    mockSendNotification.mockResolvedValue({} as $IntentionalAny);

    await sendToSubscriptions(subscriptions, payload);

    expect(mockSendNotification).toHaveBeenCalledWith(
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

    mockSendNotification.mockResolvedValue({} as $IntentionalAny);

    await sendToSubscriptions(subscriptions, payload);

    const callArg = mockSendNotification.mock.calls[0][1];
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

    mockSendNotification.mockResolvedValue({} as $IntentionalAny);

    await sendToSubscriptions(subscriptions, payload);

    const callArg = mockSendNotification.mock.calls[0][1];
    const parsedPayload = JSON.parse(callArg as string);

    expect(parsedPayload.icon).toBe('/custom-icon.png');
  });

  it('should handle empty subscriptions array', async () => {
    const results = await sendToSubscriptions([], {
      title: 'Test',
      body: 'Message',
    });

    expect(results).toEqual([]);

    expect(mockSendNotification).not.toHaveBeenCalled();
  });

  it('should return settled results with mixed success/failure', async () => {
    const subscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
      { endpoint: 'endpoint2', p256dh: 'key2', auth: 'auth2' },
      { endpoint: 'endpoint3', p256dh: 'key3', auth: 'auth3' },
    ];
    const payload = { title: 'Test', body: 'Message' };

    mockSendNotification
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

    mockSendNotification.mockRejectedValue(new Error('Push failed'));

    const results = await sendToSubscriptions(subscriptions, payload);

    expect(results).toHaveLength(1);
    expect(results[0].status).toBe('rejected');
  });
});
