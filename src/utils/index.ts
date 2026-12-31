import type { DailyRate } from '../types';

export const getURLParameter = (param: string) => {
  const url = new URL(window.location.href);
  return url.searchParams.get(param) || '';
}

const dayInMs = 1000 * 60 * 60 * 24;

export const filterByDays = (rates: DailyRate[], days: number, now = Date.now()) =>
  rates.filter(({ date }) => (now - +new Date(date)) / dayInMs <= days);
