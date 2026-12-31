import { act, renderHook } from '@testing-library/react';
import axios from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { dailyResponse } from '../test/helpers';
import { useDailyRates } from './useDailyRates';

describe('useDailyRates', () => {
  it('keeps the loaded rates when a refresh fails', async () => {
    const get = vi.spyOn(axios, 'get').mockResolvedValueOnce(dailyResponse([1, 2]));
    const { result } = renderHook(() => useDailyRates({ from: 'USD', to: 'EUR' }));
    await act(() => result.current.load());

    get.mockRejectedValueOnce(new Error('offline'));
    await act(() => result.current.load());

    expect(result.current.rates).toHaveLength(2);
    expect(result.current.error).toMatch('Could not reach');
  });
});
