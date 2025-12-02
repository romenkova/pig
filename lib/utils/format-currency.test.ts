import { formatCurrency } from './format-currency';

describe('formatCurrency', () => {
  it('should format currency correctly', () => {
    expect(formatCurrency(123, '$')).toBe('123 $');
  });

  it('handles empty sign correctly', () => {
    expect(formatCurrency(123)).toBe('123 $');
  });

  it('handles wrong input correctly', () => {
    expect(formatCurrency('hi!' as $IntentionalAny)).toBe('');
  });
});
