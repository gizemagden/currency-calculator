import axios from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { dailyResponse, daysAgo, rateResponse } from '../test/helpers';
import { getDailyRates, getExchangeRate } from '.';

const pair = { from: 'USD', to: 'EUR' };

describe('getExchangeRate', () => {
  it('returns the rate as a number', async () => {
    vi.spyOn(axios, 'get').mockResolvedValue(rateResponse('0.9123'));
    await expect(getExchangeRate(pair)).resolves.toBe(0.9123);
  });

  it('reports an unknown pair', async () => {
    vi.spyOn(axios, 'get').mockResolvedValue({ data: { 'Error Message': 'Invalid API call' } });
    await expect(getExchangeRate(pair)).rejects.toThrow('No rates are available');
  });

  it.each(['', 'abc', '0', '-1', 'Infinity', undefined])('rejects the unusable rate %j', async (rate) => {
    vi.spyOn(axios, 'get').mockResolvedValue({ data: { 'Realtime Currency Exchange Rate': { '5. Exchange Rate': rate } } });
    await expect(getExchangeRate(pair)).rejects.toThrow('unreadable');
  });
});

describe('getDailyRates', () => {
  it('returns typed rates, oldest first', async () => {
    vi.spyOn(axios, 'get').mockResolvedValue(dailyResponse([1, 3]));
    const values = { open: 0.9, high: 0.92, low: 0.89, close: 0.91 };
    await expect(getDailyRates(pair)).resolves.toEqual([
      { date: daysAgo(3), ...values },
      { date: daysAgo(1), ...values },
    ]);
  });

  it('rejects a history with an unreadable value', async () => {
    const response = dailyResponse([1]);
    for (const day of Object.values(response.data['Time Series FX (Daily)'] as Record<string, Record<string, string>>)) {
      delete day['4. close'];
    }
    vi.spyOn(axios, 'get').mockResolvedValue(response);
    await expect(getDailyRates(pair)).rejects.toThrow('unreadable');
  });
});
