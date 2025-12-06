import { getSummaryQuery } from './get-summary';
import { getItems } from '@/lib/db/item/get-many';
import { slugToDaysCount } from '@/lib/utils';

jest.mock('@/lib/db/item/get-many', () => ({
  getItems: jest.fn(),
}));

jest.mock('@/lib/utils', () => ({
  slugToDaysCount: jest.fn(),
  slugToDate: jest.fn(),
  getNextPayment: jest.fn(),
  isPaymentInMonth: jest.fn(),
}));

const mockGetItems = getItems as jest.MockedFunction<typeof getItems>;
const mockSlugToDaysCount = slugToDaysCount as jest.MockedFunction<
  typeof slugToDaysCount
>;

describe('getSummaryQuery', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return empty summary when no month provided', async () => {
    const result = await getSummaryQuery({});

    expect(result).toEqual({
      total: {},
      diff: 0,
      daily: 0,
      daysCount: 0,
    });
    expect(mockGetItems).not.toHaveBeenCalled();
  });

  it('should calculate summary correctly with income and expenses', async () => {
    mockGetItems.mockResolvedValue({
      status: 'ok',
      data: [
        { id: 1, name: 'Salary', type: 'income', amount: 5000 },
        { id: 2, name: 'Freelance', type: 'income', amount: 1000 },
        { id: 3, name: 'Rent', type: 'expense', amount: 1500 },
        { id: 4, name: 'Food', type: 'expense', amount: 500 },
      ],
    } as $IntentionalAny);
    mockSlugToDaysCount.mockReturnValue(30);

    const result = await getSummaryQuery({ month: '2024-01' });

    expect(result).toEqual({
      total: { income: 6000, expense: 2000, subs: 0 },
      diff: 4000,
      daily: Math.round(4000 / 30),
      daysCount: 30,
    });
    expect(mockGetItems).toHaveBeenCalledWith({ month: '2024-01' });
    expect(mockSlugToDaysCount).toHaveBeenCalledWith('2024-01');
  });

  it('should handle only income items', async () => {
    mockGetItems.mockResolvedValue({
      status: 'ok',
      data: [{ id: 1, name: 'Salary', type: 'income', amount: 3000 }],
    } as $IntentionalAny);
    mockSlugToDaysCount.mockReturnValue(31);

    const result = await getSummaryQuery({ month: '2024-03' });

    expect(result).toEqual({
      total: { income: 3000, expense: 0, subs: 0 },
      diff: 3000,
      daily: Math.round(3000 / 31),
      daysCount: 31,
    });
  });

  it('should handle only expense items', async () => {
    mockGetItems.mockResolvedValue({
      status: 'ok',
      data: [{ id: 1, name: 'Rent', type: 'expense', amount: 2000 }],
    } as $IntentionalAny);
    mockSlugToDaysCount.mockReturnValue(28);

    const result = await getSummaryQuery({ month: '2024-02' });

    expect(result).toEqual({
      total: { income: 0, expense: 2000, subs: 0 },
      diff: -2000,
      daily: Math.round(-2000 / 28),
      daysCount: 28,
    });
  });

  it('should handle empty items array', async () => {
    mockGetItems.mockResolvedValue({
      status: 'ok',
      data: [],
    });
    mockSlugToDaysCount.mockReturnValue(30);

    const result = await getSummaryQuery({ month: '2024-01' });

    expect(result).toEqual({
      total: { income: 0, expense: 0, subs: 0 },
      diff: 0,
      daily: 0,
      daysCount: 30,
    });
  });

  it('should handle null data from getItems', async () => {
    mockGetItems.mockResolvedValue({
      status: 'error',
      data: null,
    } as $IntentionalAny);
    mockSlugToDaysCount.mockReturnValue(30);

    const result = await getSummaryQuery({ month: '2024-01' });

    expect(result).toEqual({
      total: { income: 0, expense: 0, subs: 0 },
      diff: 0,
      daily: 0,
      daysCount: 30,
    });
  });

  it('should handle items with null amounts', async () => {
    mockGetItems.mockResolvedValue({
      status: 'ok',
      data: [
        { id: 1, name: 'Salary', type: 'income', amount: null },
        { id: 2, name: 'Rent', type: 'expense', amount: 1000 },
      ],
    } as $IntentionalAny);
    mockSlugToDaysCount.mockReturnValue(30);

    const result = await getSummaryQuery({ month: '2024-01' });

    expect(result).toEqual({
      total: { income: 0, expense: 1000, subs: 0 },
      diff: -1000,
      daily: Math.round(-1000 / 30),
      daysCount: 30,
    });
  });

  it('should default daysCount to 1 if slugToDaysCount returns null', async () => {
    mockGetItems.mockResolvedValue({
      status: 'ok',
      data: [{ id: 1, name: 'Salary', type: 'income', amount: 3000 }],
    } as $IntentionalAny);
    mockSlugToDaysCount.mockReturnValue(null);

    const result = await getSummaryQuery({ month: 'invalid-month' });

    expect(result).toEqual({
      total: { income: 3000, expense: 0, subs: 0 },
      diff: 3000,
      daily: 3000 / 1,
      daysCount: 1,
    });
  });
});
