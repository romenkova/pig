import { mockDrizzle } from '@/test/mocks/mock-db';
import { getUserPrefs } from './get-prefs';

jest.mock('@/lib/db/db', () => ({
  db: mockDrizzle,
}));

const mockItem = { currencyLabel: '' };

describe('getUserPrefs', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockDrizzle.select.mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue([mockItem]),
      }),
    });
  });

  it('should succeed with valid id', async () => {
    const result = await getUserPrefs('123');
    expect(result).toEqual({ status: 'ok', data: mockItem });
  });

  it('should return error on invalid id', async () => {
    const result = await getUserPrefs(null as $IntentionalAny);
    expect(result).toEqual({ status: 'error', data: null });
  });

  it('should return empty data when not found', async () => {
    mockDrizzle.select.mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue([]),
      }),
    });
    const result = await getUserPrefs('123');
    expect(result).toEqual({ status: 'ok', data: null });
  });

  it('should return error on database error', async () => {
    mockDrizzle.select.mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockRejectedValue(new Error('DB Error')),
      }),
    });
    const result = await getUserPrefs('123');
    expect(result).toEqual({ status: 'error', data: null });
  });
});
