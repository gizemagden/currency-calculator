import { act, renderHook } from '@testing-library/react';
import axios from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { rateResponse } from '../test/helpers';
import { useConversion } from './useConversion';

const inputs = { from: 'USD', to: 'EUR', amount: '10' };
const deferred = () => {
  let resolve!: (value: unknown) => void;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
};

describe('useConversion', () => {
  it('is loading until the rate arrives', async () => {
    const response = deferred();
    vi.spyOn(axios, 'get').mockReturnValue(response.promise);
    const { result } = renderHook(() => useConversion(inputs));

    act(() => { void result.current.convert(); });
    expect(result.current.isLoading).toBe(true);

    await act(async () => response.resolve(rateResponse('2.0')));
    expect(result.current.isLoading).toBe(false);
    expect(result.current.result).toBe(20);
  });

  it('ignores an older response that arrives after a newer one', async () => {
    const slow = deferred();
    vi.spyOn(axios, 'get')
      .mockReturnValueOnce(slow.promise)
      .mockResolvedValueOnce(rateResponse('3.0'));
    const { result, rerender } = renderHook((props) => useConversion(props), { initialProps: inputs });

    act(() => { void result.current.convert(); });
    rerender({ ...inputs, to: 'GBP' });
    await act(() => result.current.convert());
    await act(async () => slow.resolve(rateResponse('2.0')));

    expect(result.current.result).toBe(30);
    expect(result.current.isLoading).toBe(false);
  });
});
