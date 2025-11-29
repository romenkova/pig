import { capitalize } from './capitalize';

describe('capitalize', () => {
  it('should capitalize the first letter of a string', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  it('handles empty value correctly', () => {
    expect(capitalize('')).toBe('');
    expect(capitalize(undefined as $IntentionalAny)).toBe('');
  });

  it('handles wrong type string correctly', () => {
    expect(capitalize(123 as $IntentionalAny)).toBe('');
  });
});
