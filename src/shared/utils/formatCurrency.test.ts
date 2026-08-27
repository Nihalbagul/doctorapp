import { formatCurrency } from './formatCurrency';

describe('formatCurrency', () => {
  it('includes the numeric amount with no decimal places', () => {
    expect(formatCurrency(499)).toContain('499');
    expect(formatCurrency(499)).not.toMatch(/\.\d/);
  });

  it('rounds fractional amounts to whole units', () => {
    expect(formatCurrency(499.6)).toContain('500');
    expect(formatCurrency(499.4)).toContain('499');
  });

  it('formats zero', () => {
    expect(formatCurrency(0)).toContain('0');
  });

  it('uses Indian digit grouping for large amounts (lakhs)', () => {
    // 100000 -> "1,00,000" under en-IN grouping, not "100,000"
    expect(formatCurrency(100000)).toContain('1,00,000');
  });

  it('respects an explicit currency code', () => {
    expect(formatCurrency(10, 'USD')).toContain('10');
  });
});
