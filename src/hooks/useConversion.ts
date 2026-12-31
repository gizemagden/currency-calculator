import { useCallback } from 'react';
import { getExchangeRate } from '../api';
import type { CurrencyPair } from '../types';
import { useKeyedRequest } from './useKeyedRequest';

export const useConversion = ({ from, to, amount }: CurrencyPair & { amount: string }) => {
  const request = useCallback(
    async () => (await getExchangeRate({ from, to })) * Number(amount),
    [from, to, amount],
  );
  const { data, error, isLoading, run } = useKeyedRequest(`${from}/${to}/${amount}`, request);

  // A failed attempt hides the earlier result, so it is not mistaken for a new one.
  return { result: error ? null : data, error, isLoading, convert: run };
};
