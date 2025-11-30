import { UnauthorizedError } from '@/types/errors';
import { getServerUID } from './get-server-uid';

jest.mock('@/lib/auth/auth', () => ({
  auth: {
    api: {
      getSession: jest.fn(),
    },
  },
}));

jest.mock('@/lib/db/db', () => ({
  db: {},
}));

jest.mock('next/headers', () => ({
  headers: jest.fn(() => new Map()),
}));

const mockGetSession = jest.requireMock('@/lib/auth/auth').auth.api.getSession;

describe('getServerUID', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return UID for valid session', async () => {
    mockGetSession.mockResolvedValue({
      user: { id: 'user-123' },
    });
    const uid = await getServerUID();
    expect(uid).toBe('user-123');
    expect(mockGetSession).toHaveBeenCalledTimes(1);
  });

  it('should throw on no session', async () => {
    mockGetSession.mockResolvedValue(null);
    await expect(getServerUID()).rejects.toThrow(UnauthorizedError);
  });

  it('should handle auth API errors', async () => {
    mockGetSession.mockRejectedValue(new Error('Auth Error'));
    await expect(getServerUID()).rejects.toThrow('Auth Error');
  });
});
