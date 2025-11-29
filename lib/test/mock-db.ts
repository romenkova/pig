export const mockDrizzle = {
  insert: jest.fn().mockReturnValue({
    values: jest.fn().mockReturnValue({ status: 'ok' }),
  }),
  update: jest.fn().mockReturnValue({
    set: jest.fn().mockReturnValue({
      where: jest.fn().mockReturnValue({ status: 'ok' }),
    }),
  }),
  delete: jest.fn().mockReturnValue({
    where: jest.fn().mockReturnValue({ status: 'ok' }),
  }),
  select: jest.fn().mockReturnValue({
    from: jest.fn().mockReturnValue({
      where: jest.fn().mockReturnValue({ status: 'ok' }),
    }),
  }),
};
