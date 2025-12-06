import { mockDrizzle } from '@/test/mocks/mock-db';
import { getServerUID } from '@/lib/auth/get-server-uid';
import { updateUserPrefs, UserPrefsSchema } from './update-prefs';
import { UnauthorizedError } from '@/types/errors';

jest.mock('@/lib/db/db', () => ({
  db: mockDrizzle,
}));
jest.mock('@/lib/auth/get-server-uid', () => ({
  getServerUID: jest.fn(),
}));

const mockGetServerUID = getServerUID as jest.MockedFunction<
  typeof getServerUID
>;
const validInput: UserPrefsSchema = { currencyLabel: '$' };

describe('updateUserPrefs', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock insert.onConflictDoUpdate chain
    mockDrizzle.insert.mockReturnValue({
      values: jest.fn().mockReturnValue({
        onConflictDoUpdate: jest.fn().mockReturnValue({
          target: jest.fn().mockReturnValue({
            set: jest.fn().mockResolvedValue({ status: 'ok' }),
          }),
        }),
      }),
    });
  });

  it('should succeed with valid data', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    const result = await updateUserPrefs(validInput);
    expect(result).toEqual({ status: 'ok' });
    expect(mockGetServerUID).toHaveBeenCalledTimes(1);
  });

  it('should throw on authentication error', async () => {
    mockGetServerUID.mockRejectedValue(new UnauthorizedError());
    await expect(updateUserPrefs(validInput)).rejects.toThrow(
      UnauthorizedError
    );
  });

  it('should error on database error', async () => {
    mockGetServerUID.mockResolvedValue('user-123');
    mockDrizzle.insert.mockReturnValue({
      values: jest.fn().mockReturnValue({
        insert: jest.fn().mockRejectedValue(new Error('DB Error')),
      }),
    });

    const result = await updateUserPrefs(validInput);
    expect(result).toEqual({ status: 'error' });
  });
});
