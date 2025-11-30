import { registerServiceWorker } from './register-service-worker';

describe('registerServiceWorker', () => {
  const mockSubscription = {
    endpoint: 'https://push.example.com/endpoint',
    toJSON: () => ({
      endpoint: 'https://push.example.com/endpoint',
      keys: { p256dh: 'key', auth: 'auth' },
    }),
  };

  const mockPushManager = {
    getSubscription: jest.fn(),
  };

  const mockRegistration = {
    pushManager: mockPushManager,
  };

  const originalNavigator = global.navigator;

  beforeEach(() => {
    jest.clearAllMocks();

    Object.defineProperty(global, 'navigator', {
      value: {
        serviceWorker: {
          register: jest.fn(),
        },
      },
      writable: true,
    });
  });

  afterEach(() => {
    Object.defineProperty(global, 'navigator', {
      value: originalNavigator,
      writable: true,
    });
  });

  it('should register service worker and return subscription', async () => {
    (navigator.serviceWorker.register as jest.Mock).mockResolvedValue(
      mockRegistration
    );
    mockPushManager.getSubscription.mockResolvedValue(mockSubscription);

    const result = await registerServiceWorker();

    expect(navigator.serviceWorker.register).toHaveBeenCalledWith('/sw.js', {
      scope: '/',
      updateViaCache: 'none',
    });
    expect(result).toBe(mockSubscription);
  });

  it('should return null when no existing subscription', async () => {
    (navigator.serviceWorker.register as jest.Mock).mockResolvedValue(
      mockRegistration
    );
    mockPushManager.getSubscription.mockResolvedValue(null);

    const result = await registerServiceWorker();

    expect(result).toBeNull();
  });

  it('should return null when registration fails', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    (navigator.serviceWorker.register as jest.Mock).mockRejectedValue(
      new Error('Registration failed')
    );

    const result = await registerServiceWorker();

    expect(result).toBeNull();
    expect(consoleSpy).toHaveBeenCalledWith(
      'Service worker registration failed:',
      expect.any(Error)
    );

    consoleSpy.mockRestore();
  });

  it('should return null when getSubscription fails', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    (navigator.serviceWorker.register as jest.Mock).mockResolvedValue(
      mockRegistration
    );
    mockPushManager.getSubscription.mockRejectedValue(
      new Error('Subscription error')
    );

    const result = await registerServiceWorker();

    expect(result).toBeNull();
    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });
});
