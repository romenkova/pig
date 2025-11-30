import { sendNotification } from './send-notification';

const mockSendNotification = jest.fn();

jest.mock('../webpush', () => ({
  getWebPush: () => ({
    sendNotification: mockSendNotification,
  }),
}));

describe('sendNotification', () => {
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

  it('should send notification successfully', async () => {
    mockSendNotification.mockResolvedValue({} as $IntentionalAny);

    const result = await sendNotification('Hello', mockSubscription);

    expect(result).toEqual({ status: 'ok' });

    expect(mockSendNotification).toHaveBeenCalledWith(
      mockSubscription,
      JSON.stringify({
        title: 'Pig',
        body: 'Hello',
        icon: '/icon-192x192.png',
      })
    );
  });

  it('should return error when subscription is null', async () => {
    const result = await sendNotification('Hello', null as $IntentionalAny);

    expect(result).toEqual({ status: 'error' });

    expect(mockSendNotification).not.toHaveBeenCalled();
  });

  it('should return error when subscription is undefined', async () => {
    const result = await sendNotification(
      'Hello',
      undefined as $IntentionalAny
    );

    expect(result).toEqual({ status: 'error' });

    expect(mockSendNotification).not.toHaveBeenCalled();
  });

  it('should return error when webpush fails', async () => {
    mockSendNotification.mockRejectedValue(new Error('Push service error'));

    const result = await sendNotification('Hello', mockSubscription);

    expect(result).toEqual({ status: 'error' });
  });

  it('should include correct payload structure', async () => {
    mockSendNotification.mockResolvedValue({} as $IntentionalAny);

    await sendNotification('Test body message', mockSubscription);

    const expectedPayload = JSON.stringify({
      title: 'Pig',
      body: 'Test body message',
      icon: '/icon-192x192.png',
    });

    expect(mockSendNotification).toHaveBeenCalledWith(
      mockSubscription,
      expectedPayload
    );
  });
});
