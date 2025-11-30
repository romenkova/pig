import '@testing-library/jest-dom';
import { setupWebApiMocks } from '@/test/mocks/web-api';

global.console = {
  ...console,
  error: process.env.DEBUG_TESTS ? console.error : jest.fn(),
};

setupWebApiMocks();
