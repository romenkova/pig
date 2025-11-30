import { formatCurrency } from './format-currency';

describe('formatCurrency', () => {
  it('should format currency correctly', () => {
    expect(formatCurrency(1234.56, '$')).toBe('1,234.56 $');
  });

  it('handles empty sign correctly', () => {
    expect(formatCurrency(1234.56)).toBe('1,234.56 $');
  });

  it('handles wrong input correctly', () => {
    expect(formatCurrency('hi!' as $IntentionalAny)).toBe('');
  });
});
