import '@testing-library/jest-dom';

global.console = {
  ...console,
  error: process.env.DEBUG_TESTS ? console.error : jest.fn(),
};
