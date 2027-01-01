import { describe, expect, it } from 'vitest';
import { formatAmount } from './format';

describe('formatAmount', () => {
  it('hides floating point noise', () => {
    expect(formatAmount(1.1 * 3, 'EUR')).toBe('3.30');
  });

  it("uses the currency's own number of decimals", () => {
    expect(formatAmount(150.4, 'JPY')).toBe('150');
    expect(formatAmount(1.5, 'KWD')).toBe('1.500');
  });

  it('groups thousands', () => {
    expect(formatAmount(1234567.891, 'USD')).toBe('1,234,567.89');
  });

  it('keeps significant digits of values below one, so they do not become zero', () => {
    expect(formatAmount(0.000061234, 'USD')).toBe('0.00006123');
    expect(formatAmount(0.9123, 'EUR')).toBe('0.9123');
    expect(formatAmount(0.0067, 'JPY')).toBe('0.0067');
    expect(formatAmount(0.5, 'USD')).toBe('0.50');
  });

  it('formats zero', () => {
    expect(formatAmount(0, 'USD')).toBe('0.00');
  });
});
