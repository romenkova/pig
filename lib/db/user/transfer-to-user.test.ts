import { mockDrizzle } from '@/test/mocks/mock-db';
import { transferPrefsToUser } from './transfer-to-user';

jest.mock('@/lib/db/db', () => ({
  db: mockDrizzle,
}));
jest.mock('@/lib/auth/get-server-uid', () => ({
  getServerUID: jest.fn(),
}));

describe('transferToUser', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock insert.onConflictDoUpdate chain
    mockDrizzle.update.mockReturnValue({
      set: jest.fn().mockReturnValue({
        where: jest.fn().mockReturnValue({ status: 'ok' }),
      }),
    });
  });

  it('should succeed with valid ids', async () => {
    const result = await transferPrefsToUser('123', '123');
    expect(result).toEqual({ status: 'ok' });
  });

  it('should error with invalid ids', async () => {
    const result = await transferPrefsToUser(
      '123',
      undefined as $IntentionalAny
    );
    expect(result).toEqual({ status: 'error' });
  });

  it('should error on database error', async () => {
    mockDrizzle.update.mockReturnValue({
      set: jest.fn().mockReturnValue({
        where: jest.fn().mockRejectedValue(new Error('DB Error')),
      }),
    });

    const result = await transferPrefsToUser('123', '123');
    expect(result).toEqual({ status: 'error' });
  });
});
