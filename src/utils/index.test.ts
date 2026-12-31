import { describe, expect, it } from 'vitest';
import { filterByDays } from '.';

const rate = (date: string) => ({ date, open: 1, high: 1, low: 1, close: 1 });

describe('filterByDays', () => {
  it('keeps the rates within the given number of days, inclusive', () => {
    const rates = ['2026-01-01', '2026-01-03', '2026-01-10'].map(rate);
    const now = +new Date('2026-01-10');
    expect(filterByDays(rates, 7, now).map((r) => r.date)).toEqual(['2026-01-03', '2026-01-10']);
  });
});
