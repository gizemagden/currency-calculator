import { useCallback } from 'react';
import { getDailyRates } from '../api';
import type { CurrencyPair } from '../types';
import { useKeyedRequest } from './useKeyedRequest';

export const useDailyRates = ({ from, to }: CurrencyPair) => {
  const request = useCallback(() => getDailyRates({ from, to }), [from, to]);
  const { data, error, isLoading, run } = useKeyedRequest(`${from}/${to}`, request);

  return { rates: data, error, isLoading, load: run };
};
