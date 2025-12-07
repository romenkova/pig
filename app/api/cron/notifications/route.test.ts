const mockFrom = jest.fn();
const mockSendToSubscriptions = jest.fn();

jest.mock('@/lib/db/db', () => ({
  db: {
    select: () => ({ from: mockFrom }),
  },
}));

jest.mock(
  '@/features/_experimental-push-notifications/send-to-subscriptions',
  () => ({
    sendToSubscriptions: (...args: unknown[]) =>
      mockSendToSubscriptions(...args),
  })
);

// Must import after mocks are set up
import { GET } from './route';

describe('GET /api/cron/notifications', () => {
  const originalCronSecret = process.env.CRON_SECRET;

  beforeEach(() => {
    jest.clearAllMocks();

    process.env.CRON_SECRET = 'test-secret';
  });

  afterEach(() => {
    process.env.CRON_SECRET = originalCronSecret;
  });

  function createRequest(authHeader?: string): Request {
    const headers = new Headers();
    if (authHeader) {
      headers.set('authorization', authHeader);
    }
    return new Request('http://localhost/api/cron/notifications', { headers });
  }

  it('should return 401 when authorization header is missing', async () => {
    const request = createRequest();

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(401);
    expect(data.error).toBe('Unauthorized');
  });

  it('should return 401 when authorization header is invalid', async () => {
    const request = createRequest('Bearer wrong-secret');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(401);
    expect(data.error).toBe('Unauthorized');
  });

  it('should throw error when CRON_SECRET is not set', async () => {
    delete process.env.CRON_SECRET;
    const request = createRequest('Bearer test-secret');

    await expect(GET(request)).rejects.toThrow(
      'Cron secret is not set on the server'
    );
  });

  it('should send notifications and return success', async () => {
    const subscriptions = [
      { endpoint: 'endpoint1', p256dh: 'key1', auth: 'auth1' },
      { endpoint: 'endpoint2', p256dh: 'key2', auth: 'auth2' },
    ];
    mockFrom.mockResolvedValue(subscriptions);
    mockSendToSubscriptions.mockResolvedValue([
      { status: 'fulfilled' },
      { status: 'fulfilled' },
    ]);

    const request = createRequest('Bearer test-secret');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.status).toBe('ok');
    expect(data.sent).toBe(2);
    expect(mockSendToSubscriptions).toHaveBeenCalledWith(subscriptions, {
      title: 'Pig',
      body: 'Your scheduled notification',
    });
  });

  it('should return 500 when an error occurs', async () => {
    mockFrom.mockRejectedValue(new Error('Database error'));

    const request = createRequest('Bearer test-secret');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.status).toBe('error');
  });

  it('should handle empty subscriptions array', async () => {
    mockFrom.mockResolvedValue([]);
    mockSendToSubscriptions.mockResolvedValue([]);

    const request = createRequest('Bearer test-secret');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.status).toBe('ok');
    expect(data.sent).toBe(0);
  });
});
